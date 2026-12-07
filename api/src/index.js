// Cat Shelter API
//
// A small REST API that runs on Cloudflare Workers.
// Every request arrives in the fetch() function at the bottom of this file,
// which looks at the method (GET, POST, DELETE) and the path (/cats, /cats/3)
// and sends back a JSON response.
//
// Endpoints:
//   GET    /            Welcome message with links to the endpoints
//   GET    /cats        List all cats
//   GET    /cats/{id}   Get one cat
//   POST   /cats        Add a cat (sandbox: not saved)
//   DELETE /cats/{id}   Remove a cat (sandbox: not saved)

import { cats } from './cats.js';

// Headers sent with every response.
// The Access-Control-* headers (CORS) let web pages on other sites, such as the
// "Try it" buttons on the documentation site, call this API from a browser.
const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

// Builds a JSON response with a status code, for example 200 or 404.
function json(status, body) {
  return new Response(JSON.stringify(body, null, 2), { status, headers: HEADERS });
}

// Builds an error response. Every error has the same shape:
// a short machine-readable code and a sentence that tells people what to do next.
function error(status, code, message) {
  return json(status, { error: code, message });
}

// Turns the {id} part of the path into a number, or returns null if it isn't one.
function parseId(text) {
  return /^\d+$/.test(text) ? Number(text) : null;
}

// Checks the data sent to POST /cats. Returns an error message, or null if the data is valid.
function validateNewCat(body) {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return 'The request body must be a JSON object, for example {"name": "Biscuit", "age": 3}.';
  }
  if (typeof body.name !== 'string' || body.name.trim() === '') {
    return 'The "name" field is required and must be text, for example "Biscuit".';
  }
  if (!Number.isInteger(body.age) || body.age < 0) {
    return 'The "age" field is required and must be a whole number of 0 or more, for example 3.';
  }
  if (body.color !== undefined && typeof body.color !== 'string') {
    return 'The "color" field is optional, but if you include it, it must be text, for example "black".';
  }
  return null;
}

// ---------- Endpoint handlers ----------

function welcome() {
  return json(200, {
    message: 'Welcome to the Cat Shelter API.',
    endpoints: {
      listCats: 'GET /cats',
      getCat: 'GET /cats/{id}',
      addCat: 'POST /cats',
      removeCat: 'DELETE /cats/{id}',
    },
  });
}

function listCats() {
  return json(200, { count: cats.length, cats });
}

function getCat(idText) {
  const id = parseId(idText);
  if (id === null) {
    return error(400, 'invalid_id', `"${idText}" isn't a valid cat ID. Use a whole number, for example GET /cats/1.`);
  }
  const cat = cats.find((c) => c.id === id);
  if (!cat) {
    return error(404, 'not_found', `No cat with ID ${id} exists. To see all cats, send GET /cats.`);
  }
  return json(200, cat);
}

async function addCat(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return error(400, 'invalid_json', 'The request body isn\'t valid JSON. Check for missing quotes, commas, or braces.');
  }

  const problem = validateNewCat(body);
  if (problem) {
    return error(400, 'invalid_cat', problem);
  }

  // Sandbox: build the new cat and return it, but don't save it.
  const newCat = {
    id: cats.length + 1,
    name: body.name.trim(),
    age: body.age,
    color: body.color ?? 'unknown',
  };
  return json(201, newCat);
}

function removeCat(idText) {
  const id = parseId(idText);
  if (id === null) {
    return error(400, 'invalid_id', `"${idText}" isn't a valid cat ID. Use a whole number, for example DELETE /cats/1.`);
  }
  if (!cats.some((c) => c.id === id)) {
    return error(404, 'not_found', `No cat with ID ${id} exists. To see all cats, send GET /cats.`);
  }
  // Sandbox: report success, but don't remove the cat.
  // 204 No Content means "it worked, and there's nothing to send back."
  return new Response(null, { status: 204, headers: HEADERS });
}

// ---------- Router ----------
// Cloudflare calls fetch() once for every request.

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/'; // Treat /cats/ the same as /cats.
    const method = request.method;

    // Browsers send an OPTIONS request first to ask whether a cross-site call is allowed.
    if (method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: HEADERS });
    }

    if (path === '/') {
      if (method === 'GET') return welcome();
      return error(405, 'method_not_allowed', 'This path only supports GET.');
    }

    if (path === '/cats') {
      if (method === 'GET') return listCats();
      if (method === 'POST') return addCat(request);
      return error(405, 'method_not_allowed', 'This path only supports GET and POST.');
    }

    const match = path.match(/^\/cats\/([^/]+)$/);
    if (match) {
      if (method === 'GET') return getCat(match[1]);
      if (method === 'DELETE') return removeCat(match[1]);
      return error(405, 'method_not_allowed', 'This path only supports GET and DELETE.');
    }

    return error(404, 'not_found', `There's no endpoint at ${path}. To see all endpoints, send GET /.`);
  },
};
