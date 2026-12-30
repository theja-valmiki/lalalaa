# Modular backend

LalalaaApplication scans com.lalalaa. The common package owns response and error handling plus service health. Config owns correlation and infrastructure wiring. Security owns the HTTP policy and future resource access checks.

| Feature | Ownership |
|---|---|
| auth | Sessions and identity providers |
| user | Account profiles and preferences |
| verification | Evidence and verification decisions |
| vehicle | Vehicle metadata and documents |
| ride | Published routes and schedules |
| booking | Seat allocation and booking state |
| pricing | Quote calculations |
| payment | Financial records and refunds |
| trip | Trip lifecycle |
| tracking | Location events |
| chat | Conversations |
| notification | Delivery channels |
| review | Ratings |
| safety | Incidents |
| support | Cases |
| admin | Privileged workflows through feature services |
| analytics | Derived reporting data |

These directories reserve boundaries only. A controller accepts validated DTOs and delegates to services. Services own transaction boundaries with @Transactional. A mapper separates DTOs and persistence entities. Repository and entity packages stay private to the owning feature. Other modules call service contracts or consume events after commit. Exception types map to public errors through advice. Avoid cyclic dependencies and direct repository access across modules.

Use UUID primary keys, snake_case names, TIMESTAMPTZ in UTC and NUMERIC(12,2) for currency. Add immutable versioned Flyway migrations. Hibernate validates on startup. V1 enables PostGIS only. Managed databases may need the extension enabled by the operator first.

PostgreSQL remains authoritative for seat inventory. Future Redis keys should use isolated prefixes for cache, rate limits, reservations and coordination. Apply bounded TTLs and atomic operations, validate owners before release and recheck durable state transactionally. No business keys are created here.
