# API specification

This reference describes the Express API at commit `04606fe4cae32af6bfc009ce4d5a48b906999da9` (`feat/kamayabi` at the time of writing). The entry point is [`server/src/server.ts`](server/src/server.ts), and all routes are registered directly in [`server/src/app.ts`](server/src/app.ts). There is no API version prefix.

## Base URL and request conventions

- Local base URL: `http://localhost:3000`. Set `PORT` to change it; the server uses `Number(process.env.PORT) || 3000`.
- No authentication, API key, or authorization header is required by the application.
- No endpoint reads a request body. Send greeting inputs in the query string. Global JSON and URL-encoded body parsers still run before routing, so malformed JSON sent with a JSON content type can be rejected before a handler runs.
- The handlers return HTTP `200 OK` and `Content-Type: application/json; charset=utf-8`. They do not define a shared JSON error format.

## Endpoints

| Method and path | Purpose | Inputs |
| --- | --- | --- |
| `GET /health` | Report server health and process uptime | None |
| `GET /namashkaram` | Return a greeting and indicate which details are missing | Optional query parameters: `name`, `age`, `role` |
| `GET /:id` | Return a message containing the supplied ID | Required single path segment: `id` |

Express also serves `HEAD` for these GET routes, with headers and no response body. The server does not register any separate HEAD handlers.

### `GET /health`

No path parameters, query parameters, or request body are used.

**200 response**

| Field | Type | Value |
| --- | --- | --- |
| `success` | string | Always `"true"`, not the JSON boolean `true` |
| `message` | string | Always `"server running healthily 1234"` |
| `uptime` | number | Node.js process uptime in seconds; may include a fractional part |

```json
{
  "success": "true",
  "message": "server running healthily 1234",
  "uptime": 42.5
}
```

### `GET /namashkaram`

No path parameters or request body are used. All query parameters are optional. Each is read only if Express provides a string; repeated keys that are returned as arrays are treated as missing. Unrecognized keys are ignored.

| Query parameter | Type on the wire | How the handler uses it |
| --- | --- | --- |
| `name` | string | Trims whitespace. If absent or blank after trimming, marks `name` missing and greets `Guest`. |
| `age` | string | Trims whitespace, converts a nonblank value with JavaScript `Number()`, and accepts it only if the result is finite. There is no integer, sign, or range check: `0`, negative values, and decimals are accepted. Blank, nonnumeric, and non-finite values are treated as missing. |
| `role` | string | Trims whitespace. If absent or blank after trimming, marks `role` missing and omits the role sentence. |

**200 response**

| Field | Type | Value |
| --- | --- | --- |
| `success` | boolean | Always `true`, even when details are missing |
| `status` | string | `"Includes all details"` if all three values are present. Otherwise, joins missing field names in `name`, `age`, `role` order with `" & "` and appends `" missing"`. |
| `message` | string | Starts with `Hello, <name>! `, using `Guest` if needed. If age is present, adds `you're <converted age> years old`. Then adds `:)` with no extra space before it. If role is present, appends two spaces followed by `Happy to know that you work as a <role>!`. |

Request: `GET /namashkaram?name=Asha&age=21&role=software%20developer`

```json
{
  "success": true,
  "status": "Includes all details",
  "message": "Hello, Asha! you're 21 years old:)  Happy to know that you work as a software developer!"
}
```

Request: `GET /namashkaram?name=Asha&age=not-a-number`

```json
{
  "success": true,
  "status": "age & role missing",
  "message": "Hello, Asha! :)"
}
```

Request: `GET /namashkaram`

```json
{
  "success": true,
  "status": "name & age & role missing",
  "message": "Hello, Guest! :)"
}
```

### `GET /:id`

| Path parameter | Type | Required | How the handler uses it |
| --- | --- | --- | --- |
| `id` | string | Yes | Takes the decoded value of one nonempty path segment. There is no validation, resource lookup, or existence check. |

No query parameters or request body are used. `/health` and `/namashkaram` are registered first and are handled by their own routes. Other matching single-segment GET paths return a response from `/:id`, even when the ID is unknown to the application.

**200 response**

| Field | Type | Value |
| --- | --- | --- |
| `success` | boolean | Always `true` |
| `message` | string | `message received from <id>!` |

Request: `GET /demo-123`

```json
{
  "success": true,
  "message": "message received from demo-123!"
}
```

## Unmatched requests and errors

`GET /`, GET paths with multiple segments such as `/one/two`, and methods without a matching handler (for example, `POST /health`) fall through to Express's default `404` response rather than a custom JSON response. Express may answer `OPTIONS` on matching paths automatically. Routing and body-parser errors use Express's default handling; clients should not assume those responses are JSON.
