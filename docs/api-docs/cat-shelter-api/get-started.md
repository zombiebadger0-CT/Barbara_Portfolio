---
title: "Cat shelter API: Get started"
sidebar_position: 2
description: Send your first requests to the cat shelter API with curl. List cats, get a cat, add a cat, and handle a 404 error.
---

# Cat shelter API: Get started

This quickstart shows you how to send requests to the cat shelter API with curl. You list all cats, get one cat, add a cat, and handle an error.

## Before you begin

- Install [curl](https://curl.se/). It's included with macOS, most Linux distributions, and Windows 10 and later.
- On Windows, run the examples in Git Bash or WSL. The examples use single quotation marks, which Command Prompt and PowerShell handle differently.

You don't need an API key.

:::tip

You can also send these requests from your browser. Each page in the [API reference](reference/cat-shelter-api.info.mdx) has a **Send API Request** panel. Enter a value for each parameter before you send the request.

:::

## Step 1: List all cats

Send a `GET` request to `/cats`:

```bash
curl https://api.barbaramorach.me/cats
```

The response contains the number of cats and an array of cat objects. This example is shortened to two cats:

```json
{
  "count": 5,
  "cats": [
    {
      "id": 1,
      "name": "Biscuit",
      "age": 3,
      "color": "orange tabby"
    },
    {
      "id": 2,
      "name": "Mochi",
      "age": 1,
      "color": "white"
    }
  ]
}
```

## Step 2: Get a cat

Send a `GET` request to `/cats/{id}`. This example gets the cat with ID `2`:

```bash
curl https://api.barbaramorach.me/cats/2
```

The response is a single cat object:

```json
{
  "id": 2,
  "name": "Mochi",
  "age": 1,
  "color": "white"
}
```

## Step 3: Add a cat

Send a `POST` request to `/cats` with a JSON body. The `name` and `age` fields are required, and `color` is optional.

```bash
curl -i -X POST https://api.barbaramorach.me/cats \
  -H "Content-Type: application/json" \
  -d '{"name": "Toast", "age": 4, "color": "brown tabby"}'
```

The API returns `201 Created` and the new cat, with an ID assigned by the API. This example omits most response headers:

```http
HTTP/2 201
content-type: application/json; charset=utf-8

{
  "id": 6,
  "name": "Toast",
  "age": 4,
  "color": "brown tabby"
}
```

:::note

The sandbox doesn't save new cats. A later `GET /cats` request still returns five cats. For details, see [Sandbox behavior](overview.md#sandbox-behavior).

:::

## Step 4: Handle an error

Request a cat ID that doesn't exist:

```bash
curl -i https://api.barbaramorach.me/cats/99
```

The API returns `404 Not Found` and an error object:

```http
HTTP/2 404
content-type: application/json; charset=utf-8

{
  "error": "not_found",
  "message": "No cat with ID 99 exists. To see all cats, send GET /cats."
}
```

Use the `error` code to handle errors in your code. The `message` is for people, and its wording can change.

## Next steps

- For every error code and an example of error handling in JavaScript, see [Errors](errors.md).
- For every parameter, field, and response code, see the [API reference](reference/cat-shelter-api.info.mdx).
