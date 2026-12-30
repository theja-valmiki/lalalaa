# Configuration

| Environment | Spring profile | Clients |
|---|---|---|
| Local | dev | Vite development, Expo local |
| Tests | test | Vitest and Jest with stubbed HTTP, Testcontainers for API |
| Staging | staging | Vite build --mode staging and staging Expo build environment |
| Production | prod | Vite production and release Expo build environment |

Set SPRING_PROFILES_ACTIVE explicitly. Base defaults disable OpenAPI and validate database schemas. Set DB_HOST, DB_PORT (5432), DB_NAME, DB_USER, DB_PASSWORD, REDIS_HOST, REDIS_PORT (6379), REDIS_PASSWORD and comma-separated CORS_ORIGINS per environment. The local Redis container runs unauthenticated on loopback. Leave REDIS_PASSWORD empty locally. Outside development use private networking, managed secrets, encrypted database connections and SPRING_DATA_REDIS_SSL_ENABLED=true. Never use the development Compose file as a public deployment.

Copy each client template to .env.local only when overriding its defaults. VITE_API_URL and EXPO_PUBLIC_API_URL are public origins without /api/v1. Rebuild clients after changing release values. Host clients read their own directories. Compose uses root values. Do not place secrets in browser or Expo variables.

Firebase, Google OAuth, R2, Resend, maps, JWT issuer and telemetry values are placeholders for later integrations. No external account is necessary. The telemetry bridge enables tracing without configuring an external exporter. Keep service credentials in a secret store. Never commit local environment files.
