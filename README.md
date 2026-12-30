# lalalaa

Phase 1 development foundation for mobile, customer web, admin and the modular API. Each client displays the result of a readiness probe. Business features and production screens remain out of scope.

Start with [local setup](docs/LOCAL_DEVELOPMENT_SETUP.md) and [environment configuration](docs/ENVIRONMENT_CONFIGURATION.md). The [Phase 1 report](docs/PHASE_1_REPORT.md) records validation and remaining work.

| Command | Purpose |
|---|---|
| `pnpm install` | Install workspace dependencies |
| `pnpm ports` | Check development ports before startup |
| `pnpm dev:infra` | Start PostgreSQL with PostGIS and Redis |
| `pnpm dev:backend` | Run the Spring API using the root environment |
| `pnpm dev:web` | Customer web on 3000 |
| `pnpm dev:admin` | Admin on 3001 |
| `pnpm dev:mobile` | Expo on 8081 |
| `pnpm typecheck` | Check all workspace projects |
| `pnpm lint` | Run ESLint |
| `pnpm test` | Run client, shared and backend unit tests |
| `pnpm build` | Build web apps and API, check mobile types |

See [structure](docs/REPOSITORY_STRUCTURE.md), [modules](docs/BACKEND_MODULE_ARCHITECTURE.md), [API](docs/API_CONVENTIONS.md), [decisions](docs/ARCHITECTURE_DECISIONS.md), [versions](docs/DEPENDENCY_VERSIONS.md) and [Phase 2 readiness](docs/PHASE_2_READINESS.md).
