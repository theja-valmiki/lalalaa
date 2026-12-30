# Repository structure

| Path | Responsibility |
|---|---|
| apps/mobile | Expo Router mobile entry and Jest |
| apps/web | Vite customer app and Vitest |
| apps/admin | Independent Vite admin app and Vitest |
| backend/lalalaa-api | Spring Boot, Maven Wrapper, Flyway, tests and Dockerfile |
| packages/shared-types | Response, health, error and pagination types |
| packages/shared-utils | IST dates, INR formatting and validation |
| packages/api-client | Axios factory and interceptors |
| packages/design-tokens | Color, typography, spacing, radius and themes |
| infrastructure/docker | Client development image |
| infrastructure/cloud | Reserved for future infrastructure |
| scripts | Cross-platform Maven launcher and port check |
| .github | CI and Dependabot |
| docs | Architecture, operating notes and phase reports |

The root holds Compose, environment templates, pnpm configuration, shared TypeScript, lint and format settings. See [module ownership](BACKEND_MODULE_ARCHITECTURE.md).
