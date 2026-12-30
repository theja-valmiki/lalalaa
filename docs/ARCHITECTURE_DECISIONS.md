# Decisions

- A single Spring Boot process keeps related transactions local. Package ownership limits coupling as the product grows.
- pnpm links TypeScript sources directly. Hoisted dependencies support Expo and Jest resolution. Web and admin have separate entry points, routers, configuration and query caches.
- The shared HTTP client receives a public origin from each app. Browser and device addresses differ from Docker service DNS.
- Health exposes only service status. A dependency outage fails readiness without forcing liveness failure.
- UTC storage and Asia/Kolkata display keep Indian dates consistent. Currency defaults to INR. Inter and Noto Sans tokens name future fonts. Native and browser defaults remain available until fonts ship.
- Local Compose supports a host workflow and an optional full profile. No deployment or paid service is configured.
