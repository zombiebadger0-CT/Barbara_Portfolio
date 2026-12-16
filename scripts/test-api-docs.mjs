// Docs test: runs the curl examples in the cat shelter API docs and checks
// that the API answers the way the docs say it does.
//
// How it works:
//   1. Reads every Markdown page in docs/api-docs/cat-shelter-api (not the
//      generated reference pages, which come from api/openapi.yaml).
//   2. Finds each ```bash code block that contains a curl command, and the
//      ```json or ```http block that follows it: the response the docs show.
//   3. Runs the curl command and compares the real response with the docs:
//      - The status code, if the docs show one (for example "HTTP/2 404").
//        A ```json block with no status line means any 2xx status.
//      - Every header the docs show (for example content-type).
//      - The JSON body. Every field in the docs must have the same value in
//        the real response. A list in the docs can be shorter than the real
//        list (the docs say when an example is shortened), but each item it
//        shows must match. Extra fields in the real response are allowed.
//   4. Checks the whole real response against api/openapi.yaml (contract
//      testing). The status code must be one the OpenAPI file lists for that
//      operation, and the JSON body must match that response's schema: every
//      required field present, with the right type. This catches problems
//      that the docs examples don't show, such as a cat with no name in the
//      full list of cats.
//
// Usage (from the project folder):
//   npm run test:api-docs
//     Tests the docs against the live API at https://api.barbaramorach.me.
//   API_BASE_URL=http://localhost:8787 npm run test:api-docs
//     Tests the docs against another copy of the API, such as `npm run dev`
//     in the api folder. CI does this to test the API code on the branch.
//
// Exits with code 1 if any example doesn't match, so CI fails.

import { execFile } from 'node:child_process';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import Ajv2020 from 'ajv/dist/2020.js';
import { parse as parseYaml } from 'yaml';

const run = promisify(execFile);

const DOCS_DIR = 'docs/api-docs/cat-shelter-api';
const DOCS_URL = 'https://api.barbaramorach.me';
const BASE_URL = (process.env.API_BASE_URL || DOCS_URL).replace(/\/+$/, '');
const OPENAPI_FILE = 'api/openapi.yaml';

// ---------- Find the examples ----------

// Returns every fenced code block in a Markdown file, with its language and
// the line number where it starts.
function codeBlocks(markdown) {
  const blocks = [];
  const lines = markdown.split('\n');
  let open = null;
  lines.forEach((line, index) => {
    const fence = line.match(/^```(\w*)/);
    if (!fence) {
      if (open) open.lines.push(line);
      return;
    }
    if (open) {
      blocks.push({ lang: open.lang, line: open.line, code: open.lines.join('\n') });
      open = null;
    } else {
      open = { lang: fence[1], line: index + 1, lines: [] };
    }
  });
  return blocks;
}

// Pairs each curl command with the response block that follows it.
function examples(file, markdown) {
  const blocks = codeBlocks(markdown);
  const found = [];
  blocks.forEach((block, i) => {
    if (block.lang !== 'bash' || !/^curl\s/.test(block.code.trim())) return;
    const next = blocks[i + 1];
    const response = next && ['json', 'http'].includes(next.lang) ? next : null;
    found.push({ file, line: block.line, command: block.code.trim(), response });
  });
  return found;
}

// ---------- Run a curl command ----------

// Runs the command the way a reader would, in bash, after two changes:
// -s hides the progress bar, and -i includes the status line and headers.
// Only commands that call the documented API are run.
async function runCurl(command) {
  if (!command.includes(DOCS_URL)) {
    throw new Error(`The command doesn't call ${DOCS_URL}, so it wasn't run.`);
  }
  const script = command.replace(/^curl\s/, 'curl -s -i ').replaceAll(DOCS_URL, BASE_URL);
  const { stdout } = await run('bash', ['-c', script], { timeout: 30_000 });
  return parseHttp(stdout);
}

// Splits a raw HTTP response (status line, headers, blank line, body) into parts.
// Skips any "100 Continue" responses that come before the real one.
function parseHttp(text) {
  let rest = text.replace(/\r\n/g, '\n');
  for (;;) {
    const end = rest.indexOf('\n\n');
    const head = end === -1 ? rest : rest.slice(0, end);
    const body = end === -1 ? '' : rest.slice(end + 2);
    const [statusLine, ...headerLines] = head.split('\n');
    const status = Number(statusLine.match(/^HTTP\/[\d.]+ (\d{3})/)?.[1]);
    if (!status) throw new Error(`Unexpected response from curl:\n${text}`);
    if (status >= 100 && status < 200) {
      rest = body;
      continue;
    }
    const headers = {};
    for (const line of headerLines) {
      const colon = line.indexOf(':');
      if (colon > 0) headers[line.slice(0, colon).trim().toLowerCase()] = line.slice(colon + 1).trim();
    }
    return { status, headers, body: body.trim() };
  }
}

// ---------- Read the documented response ----------

function expectedResponse(block) {
  if (block.lang === 'json') {
    return { status: null, headers: {}, body: block.code.trim() };
  }
  return parseHttp(block.code.trim());
}

// ---------- Compare ----------

// Returns a list of differences between the documented JSON and the real JSON.
function compareJson(expected, actual, where = 'body') {
  if (Array.isArray(expected)) {
    if (!Array.isArray(actual)) return [`${where}: the docs show a list, but the API returned ${JSON.stringify(actual)}.`];
    if (expected.length > actual.length) {
      return [`${where}: the docs show ${expected.length} items, but the API returned ${actual.length}.`];
    }
    return expected.flatMap((item, i) => compareJson(item, actual[i], `${where}[${i}]`));
  }
  if (expected !== null && typeof expected === 'object') {
    if (actual === null || typeof actual !== 'object' || Array.isArray(actual)) {
      return [`${where}: the docs show an object, but the API returned ${JSON.stringify(actual)}.`];
    }
    return Object.keys(expected).flatMap((key) =>
      key in actual
        ? compareJson(expected[key], actual[key], `${where}.${key}`)
        : [`${where}.${key}: the docs show this field, but the API didn't return it.`],
    );
  }
  if (expected !== actual) {
    return [`${where}: the docs show ${JSON.stringify(expected)}, but the API returned ${JSON.stringify(actual)}.`];
  }
  return [];
}

function compare(expected, actual) {
  const problems = [];

  if (expected.status === null) {
    if (actual.status < 200 || actual.status > 299) {
      problems.push(`status: the docs show a successful response, but the API returned ${actual.status}.`);
    }
  } else if (expected.status !== actual.status) {
    problems.push(`status: the docs show ${expected.status}, but the API returned ${actual.status}.`);
  }

  for (const [name, value] of Object.entries(expected.headers)) {
    if (actual.headers[name] !== value) {
      problems.push(`header ${name}: the docs show "${value}", but the API returned "${actual.headers[name] ?? '(none)'}".`);
    }
  }

  if (expected.body) {
    let documented;
    try {
      documented = JSON.parse(expected.body);
    } catch (err) {
      return [...problems, `body: the JSON in the docs isn't valid (${err.message}).`];
    }
    let real;
    try {
      real = JSON.parse(actual.body);
    } catch {
      return [...problems, `body: the API didn't return JSON. It returned:\n${actual.body}`];
    }
    problems.push(...compareJson(documented, real));
  }

  return problems;
}

// ---------- Check against the OpenAPI file ----------

const spec = parseYaml(await readFile(OPENAPI_FILE, 'utf8'));
// strict: false lets the schemas use OpenAPI-only keywords such as `example`.
const ajv = new Ajv2020({ strict: false, allErrors: true });

// Replaces every local reference, such as $ref: '#/components/schemas/Cat',
// with the part of the OpenAPI file it points to.
function resolve(value) {
  if (Array.isArray(value)) return value.map(resolve);
  if (value === null || typeof value !== 'object') return value;
  if (typeof value.$ref === 'string' && value.$ref.startsWith('#/')) {
    const target = value.$ref
      .slice(2)
      .split('/')
      .reduce((node, key) => node?.[key.replaceAll('~1', '/').replaceAll('~0', '~')], spec);
    if (target === undefined) throw new Error(`${OPENAPI_FILE}: can't find ${value.$ref}.`);
    return resolve(target);
  }
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, resolve(item)]));
}

// Reads the HTTP method and path from a curl command, for example
// "curl -i -X POST https://api.barbaramorach.me/cats" gives POST and /cats.
function requestOf(command) {
  const method = command.match(/(?:-X|--request)\s+([A-Z]+)/)?.[1] ?? (/\s(-d|--data)\s/.test(command) ? 'POST' : 'GET');
  const url = command.match(new RegExp(`${DOCS_URL.replaceAll('.', '\\.')}[^\\s'"]*`))[0];
  return { method, path: new URL(url).pathname.replace(/\/+$/, '') || '/' };
}

// Finds the OpenAPI path, such as /cats/{id}, that matches a real path, such as /cats/2.
function matchPath(realPath) {
  return Object.keys(spec.paths).find((template) => {
    const pattern = template.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\\?\{[^}]+\\?\}/g, '[^/]+');
    return new RegExp(`^${pattern}$`).test(realPath);
  });
}

function checkContract(command, actual) {
  const { method, path: realPath } = requestOf(command);
  const template = matchPath(realPath);
  const operation = template && spec.paths[template][method.toLowerCase()];
  const name = `${method} ${template ?? realPath}`;

  let schema;
  let where;
  if (!operation) {
    // The OpenAPI file can't list methods that a path doesn't support, such as
    // PATCH /cats/1. The API answers those with 405 and the standard error body.
    if (actual.status !== 405) {
      return [`contract: ${OPENAPI_FILE} has no operation ${name}, and the API returned ${actual.status}, not 405.`];
    }
    schema = resolve({ $ref: '#/components/schemas/Error' });
    where = 'the Error schema';
  } else {
    const response = operation.responses?.[String(actual.status)];
    if (!response) {
      const listed = Object.keys(operation.responses ?? {}).join(', ');
      return [`contract: the API returned ${actual.status}, but ${OPENAPI_FILE} lists only ${listed} for ${name}.`];
    }
    const content = resolve(response).content;
    if (!content) {
      return actual.body ? [`contract: ${OPENAPI_FILE} says ${actual.status} for ${name} has no body, but the API returned one.`] : [];
    }
    const mediaType = (actual.headers['content-type'] ?? '').split(';')[0].trim();
    if (!content[mediaType]) {
      return [`contract: the API returned content-type "${mediaType}", but ${OPENAPI_FILE} lists ${Object.keys(content).join(', ')} for ${actual.status}.`];
    }
    schema = content[mediaType].schema;
    where = `the ${actual.status} response schema for ${name}`;
  }

  let body;
  try {
    body = JSON.parse(actual.body);
  } catch {
    return [`contract: the API didn't return JSON, so it can't match ${where}.`];
  }
  const validate = ajv.compile(schema);
  if (validate(body)) return [];
  return validate.errors.map((err) => {
    const field = `body${err.instancePath.replace(/\/(\d+)/g, '[$1]').replaceAll('/', '.')}`;
    return `contract: ${field} ${err.message}, which doesn't match ${where} in ${OPENAPI_FILE}.`;
  });
}

// ---------- Main ----------

const files = (await readdir(DOCS_DIR))
  .filter((name) => /\.mdx?$/.test(name))
  .sort()
  .map((name) => path.join(DOCS_DIR, name));

const allExamples = [];
for (const file of files) {
  allExamples.push(...examples(file, await readFile(file, 'utf8')));
}

console.log(`Testing ${allExamples.length} examples in ${DOCS_DIR} against ${BASE_URL}`);
console.log(`Checking every response against ${OPENAPI_FILE}\n`);

let failures = 0;
for (const example of allExamples) {
  const label = `${example.file}:${example.line}  ${example.command.split('\n')[0].replace(/\s*\\$/, '')}`;
  let problems;
  if (!example.response) {
    problems = ['The example has no ```json or ```http response block after it, so it can\'t be checked.'];
  } else {
    try {
      const actual = await runCurl(example.command);
      problems = [...compare(expectedResponse(example.response), actual), ...checkContract(example.command, actual)];
    } catch (err) {
      problems = [err.stderr?.trim() || err.message];
    }
  }

  if (problems.length === 0) {
    console.log(`✅ ${label}`);
  } else {
    failures += 1;
    console.log(`❌ ${label}`);
    for (const problem of problems) console.log(`     ${problem}`);
  }
}

console.log();
if (allExamples.length === 0) {
  console.log(`No curl examples found in ${DOCS_DIR}. Check the folder name in this script.`);
  process.exit(1);
}
if (failures > 0) {
  console.log(`${failures} of ${allExamples.length} examples failed. Fix the docs, the API, or the OpenAPI file.`);
  process.exit(1);
}
console.log(`All ${allExamples.length} examples match the API, and every response matches the OpenAPI file.`);
