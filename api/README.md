# Cat shelter API

A small REST API that serves sample data about five shelter cats. It's the working example behind the API documentation on [barbaramorach.me](https://barbaramorach.me).

The API runs on [Cloudflare Workers](https://developers.cloudflare.com/workers/). On your computer, it runs with Wrangler, Cloudflare's command-line tool.

## How the sandbox works

This is a sandbox API. The shelter always has the same five cats. When you add or remove a cat, the API returns a realistic response but doesn't save the change, so everyone sees the same data.

## Endpoints

| Method | Path | What it does | Success status |
| --- | --- | --- | --- |
| `GET` | `/` | Shows a welcome message and lists the endpoints. | `200 OK` |
| `GET` | `/cats` | Lists all cats. | `200 OK` |
| `GET` | `/cats/{id}` | Gets one cat. | `200 OK` |
| `POST` | `/cats` | Adds a cat. Send `name` (text) and `age` (whole number). `color` (text) is optional. | `201 Created` |
| `DELETE` | `/cats/{id}` | Removes a cat. | `204 No Content` |

## Errors

Every error response has the same shape:

```json
{
  "error": "not_found",
  "message": "No cat with ID 99 exists. To see all cats, send GET /cats."
}
```

| Status | `error` code | Cause |
| --- | --- | --- |
| `400 Bad Request` | `invalid_id` | The ID in the path isn't a whole number, for example `/cats/abc`. |
| `400 Bad Request` | `invalid_json` | The request body isn't valid JSON. |
| `400 Bad Request` | `invalid_cat` | A required field is missing, or a field has the wrong type. |
| `404 Not Found` | `not_found` | No cat has that ID, or the path doesn't exist. |
| `405 Method Not Allowed` | `method_not_allowed` | The path doesn't support that method, for example `PUT /cats`. |

## Run the API on your computer

You need [Node.js](https://nodejs.org/) 20 or later.

1. In a terminal, go to this folder:

   ```bash
   cd api
   ```

1. Install Wrangler. You only need to do this once:

   ```bash
   npm install
   ```

1. Start the API:

   ```bash
   npm run dev
   ```

   When the API is ready, the terminal shows `Ready on http://localhost:8787`.

1. Open a second terminal and send a request:

   ```bash
   curl http://localhost:8787/cats/1
   ```

1. To stop the API, go back to the first terminal and press <kbd>Control</kbd>+<kbd>C</kbd>.

## How the API is deployed

The live API is at <https://api.barbaramorach.me>.

When a pull request that changes the `api` folder is merged into `main`, the **Deploy API** workflow (`.github/workflows/deploy-api.yml`) publishes it to Cloudflare. Then it requests `GET /cats/1` from the live API and fails if the response isn't `200 OK`.

To deploy without a code change, open the repository's **Actions** tab, select **Deploy API**, and click **Run workflow**.

The workflow uses two repository secrets:

| Secret | What it is |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | A Cloudflare API token that can only edit Workers on the `barbaramorach.me` zone. |
| `CLOUDFLARE_ACCOUNT_ID` | The ID of the Cloudflare account that owns the Worker. |

## Renew the API token

The Cloudflare API token expires one year after it's created. When it expires, the **Deploy API** workflow fails with an authentication error, but the live API keeps working.

To renew the token:

1. In Cloudflare, go to **User settings** > **API tokens** and create a token with the **Edit Cloudflare Workers** policy. Limit it to your account and the `barbaramorach.me` zone.
1. Copy the new token.
1. In GitHub, go to the repository's **Settings** > **Secrets and variables** > **Actions**.
1. Next to `CLOUDFLARE_API_TOKEN`, click the pencil icon, paste the new token, and click **Update secret**.
1. In Cloudflare, delete the old token.
1. To check that the new token works, run the **Deploy API** workflow from the **Actions** tab.

## Files

| File | What it contains |
| --- | --- |
| `src/index.js` | The API code: reads each request and builds the response. |
| `src/cats.js` | The sample data: five cats. |
| `wrangler.toml` | Settings for Wrangler and Cloudflare. |
| `package.json` | The project name, the `npm run dev` command, and the Wrangler version. |
