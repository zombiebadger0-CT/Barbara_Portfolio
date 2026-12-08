---
title: "Cat shelter API: overview"
sidebar_position: 1
description: The cat shelter API is a sandbox REST API for listing, getting, adding, and removing cats. Base URL, endpoints, request format, and sandbox behavior.
---

# Cat shelter API: overview

The cat shelter API is a REST API for managing the cats at a shelter. Use it to list cats, get a cat by ID, add a cat, and remove a cat.

This is a sandbox API for a fictional shelter. Requests don't change any data. For details, see [Sandbox behavior](#sandbox-behavior).

## API basics

| | |
| --- | --- |
| **Base URL** | `https://api.barbaramorach.me` |
| **Authentication** | None |
| **Request format** | JSON, with the `Content-Type: application/json` header |
| **Response format** | JSON, encoded as UTF-8 |
| **CORS** | Requests from any origin are allowed |
| **Errors** | A `4xx` status code and a JSON body with `error` and `message` fields. See [Errors](errors.md). |

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/cats` | [List all cats](reference/list-cats.api.mdx) |
| `GET` | `/cats/{id}` | [Get a cat](reference/get-cat.api.mdx) |
| `POST` | `/cats` | [Add a cat](reference/add-cat.api.mdx) |
| `DELETE` | `/cats/{id}` | [Remove a cat](reference/remove-cat.api.mdx) |

## Sandbox behavior

The shelter always has the same five cats, with IDs `1` to `5`.

- `POST /cats` validates the request and returns `201 Created` with the new cat, but doesn't save it.
- `DELETE /cats/{id}` returns `204 No Content` for an existing cat, but doesn't remove it.

A later `GET` request returns the original five cats, so your results match the examples in this documentation.

## Next steps

- To send your first requests, see [Get started](get-started.md).
- For every parameter, field, and response code, see the [API reference](reference/cat-shelter-api.info.mdx).
