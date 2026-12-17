---
slug: /test-the-api
title: How do I view the cat shelter API test responses?
sidebar_label: View cat shelter API responses
sidebar_position: 2
description: Send a live request to the cat shelter API from your browser with the Send API Request panel, or from a terminal with curl. No API key needed.
keywords:
  - API
  - REST API
  - try it
  - Swagger
  - OpenAPI
  - Postman
  - curl
  - sandbox
  - endpoint
---

# How do I view the cat shelter API test responses?

Open any page in the [cat shelter API reference](/portfolio/api-docs/cat-shelter-api/reference/cat-shelter-api) and use its **Send API Request** panel to send a live request from your browser. You don't need an account or an API key.

The cat shelter API is a sandbox: it always has the same five cats, and requests that add or remove a cat return realistic responses without changing anything. You can't break it.

## Send a request from your browser

From the [cat shelter API reference](/portfolio/api-docs/cat-shelter-api/reference/cat-shelter-api):

1. Open [List all cats](/portfolio/api-docs/cat-shelter-api/reference/list-cats).
1. In the request panel, click **Send API Request**.

   The panel shows the response: status `200` and a list of five cats.

1. Open [Get a cat](/portfolio/api-docs/cat-shelter-api/reference/get-cat).
1. In the request panel, enter `2` for `id`, and then click **Send API Request**.

   The response is one cat, Mochi.

1. To see an error, change `id` to `99` and send the request again.

   The response is status `404` with an error code and a message that explains what to do next.

To try adding a cat, use [Add a cat](/portfolio/api-docs/cat-shelter-api/reference/add-cat). Edit the example request body, and then send it.

## Send a request from a terminal

If you prefer the command line, the [Get started](/portfolio/api-docs/cat-shelter-api/get-started) guide walks through four requests with curl. For example:

```bash
curl https://api.barbaramorach.me/cats
```

## Learn more

- [Cat shelter API: overview](/portfolio/api-docs/cat-shelter-api/overview): the base URL, endpoints, and sandbox behavior.
- [Cat shelter API: case study](/portfolio/api-docs/cat-shelter-api): how I planned, built, and documented the API with Claude Code.
