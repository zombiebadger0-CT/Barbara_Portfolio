---
title: "Cat shelter API: Errors"
sidebar_position: 3
description: Error codes returned by the cat shelter API, their causes, example responses, and how to handle them in your code.
---

# Cat shelter API: Errors

The cat shelter API uses standard HTTP status codes. A `2xx` status means that the request succeeded. A `4xx` status means that the request has a problem that you need to fix before you retry it.

## Error object

Every `4xx` response has a JSON body with two fields:

```json
{
  "error": "not_found",
  "message": "No cat with ID 99 exists. To see all cats, send GET /cats."
}
```

| Field | Type | Description |
| --- | --- | --- |
| `error` | string | A code for the type of error. Codes are stable, so use this field in your code. |
| `message` | string | A description of the error and how to fix it. The wording can change, so don't parse this field. |

## Error codes

| Status | `error` | Cause | Resolution |
| --- | --- | --- | --- |
| `400 Bad Request` | `invalid_id` | The `id` path parameter isn't a whole number. | Use a numeric ID, such as `/cats/1`. |
| `400 Bad Request` | `invalid_json` | The request body isn't valid JSON. | Fix the JSON syntax. |
| `400 Bad Request` | `invalid_cat` | The body isn't a JSON object, a required field is missing, or a field has the wrong type. | Fix the field that `message` names. See the [`NewCat` schema](reference/add-cat.api.mdx). |
| `404 Not Found` | `not_found` | No cat has the ID, or the path doesn't exist. | Get a valid ID from `GET /cats`, or check the path. |
| `405 Method Not Allowed` | `method_not_allowed` | The path doesn't support the HTTP method. | Use a method that `message` lists. |

## Example responses

### `invalid_id`

```bash
curl -i https://api.barbaramorach.me/cats/abc
```

```http
HTTP/2 400

{
  "error": "invalid_id",
  "message": "\"abc\" isn't a valid cat ID. Use a whole number, for example GET /cats/1."
}
```

### `invalid_json`

The value `Biscuit` is missing quotation marks:

```bash
curl -i -X POST https://api.barbaramorach.me/cats \
  -H "Content-Type: application/json" \
  -d '{"name": Biscuit, "age": 3}'
```

```http
HTTP/2 400

{
  "error": "invalid_json",
  "message": "The request body isn't valid JSON. Check for missing quotes, commas, or braces."
}
```

### `invalid_cat`

The required `name` field is missing:

```bash
curl -i -X POST https://api.barbaramorach.me/cats \
  -H "Content-Type: application/json" \
  -d '{"age": 3}'
```

```http
HTTP/2 400

{
  "error": "invalid_cat",
  "message": "The \"name\" field is required and must be text, for example \"Biscuit\"."
}
```

The API checks fields in this order and reports the first problem it finds: the body type, then `name`, `age`, and `color`.

### `not_found`

```bash
curl -i https://api.barbaramorach.me/cats/99
```

```http
HTTP/2 404

{
  "error": "not_found",
  "message": "No cat with ID 99 exists. To see all cats, send GET /cats."
}
```

### `method_not_allowed`

The API doesn't support updating a cat:

```bash
curl -i -X PATCH https://api.barbaramorach.me/cats/1
```

```http
HTTP/2 405

{
  "error": "method_not_allowed",
  "message": "This path only supports GET and DELETE."
}
```

## Handle errors in your code

Check the status code first. For a `4xx` status, branch on the `error` code. Other failures, such as a `5xx` status from the hosting platform, might not have a JSON body.

```js
async function getCat(id) {
  const response = await fetch(`https://api.barbaramorach.me/cats/${id}`);

  if (response.ok) {
    return response.json();
  }

  if (response.status >= 400 && response.status < 500) {
    const body = await response.json();
    if (body.error === 'not_found') {
      return null;
    }
    throw new Error(`${body.error}: ${body.message}`);
  }

  throw new Error(`Request failed with status ${response.status}`);
}
```
