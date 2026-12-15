// Pull request "How to test" check
//
// Fails if the pull request description has no "## How to test" section, or
// if the section is still empty. HTML comments (the template's instructions)
// don't count as content, so the reviewer must write real steps.
//
// The workflow passes the description in the PR_BODY environment variable.
// To test locally: PR_BODY="$(cat some-file.md)" node scripts/check-pr-body.mjs

// Dependabot writes its own descriptions (release notes and a changelog), with
// no "How to test" section. For its version updates, the docs checks are the
// test: the build, link check, and accessibility check run on every update.
if (process.env.PR_AUTHOR === 'dependabot[bot]') {
  console.log('✅ Dependency update from Dependabot. The docs checks are the test.');
  process.exit(0);
}

const body = (process.env.PR_BODY ?? '').replace(/\r\n/g, '\n');

// Find the "How to test" heading (any level, any letter case), then take
// everything up to the next heading of the same or higher level.
const heading = body.match(/^(#{1,6})\s*how to test\s*$/im);
if (!heading) {
  console.error('❌ The pull request description has no "## How to test" section.');
  console.error('   Edit the description and add the section from the template.');
  process.exit(1);
}

const level = heading[1].length;
const rest = body.slice(heading.index + heading[0].length);
const nextHeading = rest.search(new RegExp(`^#{1,${level}}\\s`, 'm'));
const section = nextHeading === -1 ? rest : rest.slice(0, nextHeading);

const content = section.replace(/<!--[\s\S]*?-->/g, '').trim();
if (content === '') {
  console.error('❌ The "How to test" section is empty.');
  console.error('   Edit the pull request description and list the steps a reviewer');
  console.error('   can follow to confirm the change works.');
  process.exit(1);
}

console.log('✅ The pull request has testing steps:\n');
console.log(content);
