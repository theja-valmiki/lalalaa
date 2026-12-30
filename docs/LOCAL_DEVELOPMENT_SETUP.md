# Local development

Use Node 22.14+ or 24, pnpm 10.32.1, a Java 21 JDK with JAVA_HOME set, Git and Docker with Compose v2. On Windows use Docker Desktop with Linux containers. Run commands from the repository root.

1. Run `npm install --global pnpm@10.32.1` and `pnpm install`.
2. Copy .env.example to .env with `cp .env.example .env` or PowerShell `Copy-Item .env.example .env`. Set a unique local DB_PASSWORD. One way to generate it is `node -p "require('crypto').randomBytes(24).toString('hex')"`. Keep it private.
3. Run `pnpm ports`. If a port shows EADDRINUSE, identify the listener with `lsof -i :3000` or PowerShell `Get-NetTCPConnection -LocalPort 3000`, substituting the reported port. Stop only your own conflicting service.
4. Run `pnpm dev:infra`, then `pnpm dev:backend` in another terminal. Check http://localhost:8080/actuator/health/readiness and http://localhost:8080/swagger-ui.html.
5. In separate terminals run `pnpm dev:web`, `pnpm dev:admin` and `pnpm dev:mobile`. Visit http://localhost:3000 and http://localhost:3001. Use a compatible Expo Go client or development build. Check for API connected. Retry after the API starts.
6. Run `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build`. For mobile bundling run `pnpm --filter @lalalaa/mobile exec expo export --platform android` and repeat with ios. Native builds require Android Studio or macOS with Xcode.

## Networking

Use http://10.0.2.2:8080 from the Android emulator and http://localhost:8080 from iOS Simulator. These are the in-code defaults. For a phone, run Expo and the API on the host, set EXPO_PUBLIC_API_URL in apps/mobile/.env.local to the computer's reachable LAN address with port 8080 and restart Metro. Use a trusted network and restrict firewall access to test devices. For native builds with cleartext restrictions use a trusted HTTPS development URL. Never disable production transport security.

## Containers

Use `docker compose --profile api up --build` for infrastructure and API, or `docker compose --profile full up --build` for the entire local stack. Docker uses internal names db and redis. Published ports bind to loopback. Containerized Metro targets local clients. Prefer host Expo for physical devices. Check `docker compose ps`, `docker compose exec redis redis-cli ping` and `docker compose exec db psql -U lalalaa -d lalalaa -c "select postgis_version()"`. Adjust the database name and user if changed. Stop with `docker compose --profile full down`. The database volume persists, including its original password.

## Maven Wrapper

From backend/lalalaa-api run `./mvnw test`, `./mvnw verify` (Docker required), `./mvnw package` or `./mvnw spring-boot:run`. On Windows use `.\mvnw.cmd` with the same arguments. For direct startup export the environment first. The root Node launcher loads .env automatically.
