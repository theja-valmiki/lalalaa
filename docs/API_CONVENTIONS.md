# HTTP conventions

GET /api/v1/health returns HTTP 200 with `{"data":{"status":"UP"},"correlationId":"..."}` when ready and 503 with DOWN otherwise. GET /actuator/health reports aggregate status. GET /actuator/health/liveness checks process health. GET /actuator/health/readiness includes readiness state, database and Redis. Actuator retains its native status envelope. Details stay private.

The server returns X-Correlation-ID and includes it in structured log context. Valid caller IDs contain 1–64 letters, digits, underscores or hyphens. Otherwise the server generates a UUID. Avoid logging tokens, request bodies or personal information.

Versioned handlers return data with correlationId. Collections use items, page (zero-based), size and total. Validation errors use HTTP 400 with code, message, fields keyed by input name and correlationId. Unexpected failures use a generic 500. Security rejects protected paths before controller handling. Clients normalize transport failures and use status codes when no API problem is available.

Development permits Swagger UI and /v3/api-docs. Other routes default to denied. A future security phase can wire the resource server dependency to a trusted JWT issuer and audience, then authorize resource ownership at service methods. The optional token callback in the client is inactive by default.
