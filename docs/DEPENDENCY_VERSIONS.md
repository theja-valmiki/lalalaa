# Dependency versions

Use Java 21 LTS, Maven Wrapper 3.3.4 with Maven 3.9.11, Spring Boot 3.5.12 and Springdoc 2.8.16. Boot manages Hibernate Spatial 6.6.44.Final, Flyway 11.7.2, Micrometer 1.15.10, OpenTelemetry 1.49.0, JUnit Jupiter 5.12.2, Mockito 5.17.0, Testcontainers 1.21.4 and REST Assured 5.5.7. PostgreSQL JDBC is pinned to 42.7.12 for security updates. See backend/lalalaa-api/pom.xml and run the Maven Wrapper with dependency:tree for transitives.

Development services use postgis/postgis:16-3.5-alpine and redis:7-alpine. CI uses Node 22 with pnpm 10.32.1. The following direct dependencies come from pnpm-lock.yaml.

| Package | Version |
|---|---|
| @babel/core | 7.29.21 |
| @emotion/react | 11.14.0 |
| @emotion/styled | 11.14.1 |
| @eslint/js | 9.39.5 |
| @mui/material | 7.3.11 |
| @tanstack/react-query | 5.109.0 |
| @testing-library/dom | 10.4.2 |
| @testing-library/react | 16.3.3 |
| @testing-library/react-native | 13.3.3 |
| @types/jest | 29.5.14 |
| @types/node | 22.20.8 |
| @types/react | 19.1.17 |
| @types/react-dom | 19.1.11 |
| @vitejs/plugin-react | 5.2.0 |
| axios | 1.23.0 |
| eslint | 9.39.5 |
| expo | 54.0.38 |
| expo-build-properties | 1.0.10 |
| expo-constants | 18.0.14 |
| expo-linking | 8.0.12 |
| expo-router | 6.0.24 |
| expo-secure-store | 15.0.8 |
| expo-sqlite | 16.0.10 |
| expo-status-bar | 3.0.9 |
| i18next | 25.10.10 |
| jest | 29.7.0 |
| jest-expo | 54.0.18 |
| jsdom | 26.1.0 |
| lucide-react | 0.562.0 |
| lucide-react-native | 0.562.0 |
| prettier | 3.10.3 |
| react | 19.1.0 |
| react-dom | 19.1.0 |
| react-hook-form | 7.94.0 |
| react-native | 0.81.5 |
| react-native-paper | 5.15.5 |
| react-native-reanimated | 4.1.7 |
| react-native-safe-area-context | 5.6.2 |
| react-native-screens | 4.16.0 |
| react-native-svg | 15.12.1 |
| react-native-worklets | 0.5.1 |
| react-router-dom | 7.18.8 |
| react-test-renderer | 19.1.0 |
| typescript | 5.9.3 |
| typescript-eslint | 8.79.0 |
| vite | 7.3.8 |
| vitest | 3.2.7 |
| zod | 4.6.7 |
| zustand | 5.1.1 |

## Security overrides

The workspace pins patched versions of PostCSS, tar, decode-uri-component, domutils and Metro. Metro 0.83.8 removes the vulnerable image-size dependency while preserving asset bundling. The query-string 7.1.3 patch accepts the decoder's ES module default export. Keep Node at 22.14 or newer. Recheck these overrides when upgrading Expo and remove them once upstream ranges include secure versions. Use the frozen lockfile in CI.
