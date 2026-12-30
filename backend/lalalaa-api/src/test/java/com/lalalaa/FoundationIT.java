package com.lalalaa;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.*;
import org.testcontainers.containers.GenericContainer;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.*;
import org.testcontainers.utility.DockerImageName;
import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;
import static org.junit.jupiter.api.Assertions.*;

@Testcontainers
@ActiveProfiles("test")
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class FoundationIT {
    @Container static PostgreSQLContainer<?> db = new PostgreSQLContainer<>(
        DockerImageName.parse("postgis/postgis:16-3.5-alpine").asCompatibleSubstituteFor("postgres"));
    @Container static GenericContainer<?> redis = new GenericContainer<>("redis:7-alpine").withExposedPorts(6379);

    @DynamicPropertySource
    static void configure(DynamicPropertyRegistry r) {
        r.add("spring.datasource.url", db::getJdbcUrl);
        r.add("spring.datasource.username", db::getUsername);
        r.add("spring.datasource.password", db::getPassword);
        r.add("spring.data.redis.host", redis::getHost);
        r.add("spring.data.redis.port", redis::getFirstMappedPort);
    }

    @Test void infrastructure(@LocalServerPort int port, @Autowired JdbcTemplate sql) {
        assertNotNull(sql.queryForObject("select postgis_version()", String.class));
        assertEquals(1, sql.queryForObject("select count(*) from flyway_schema_history where success and version='1'", Integer.class));
        for (String path : new String[]{"", "/liveness", "/readiness"}) {
            given().port(port).get("/actuator/health" + path).then().statusCode(200).body("status", equalTo("UP"));
        }
        given().port(port).header("X-Correlation-ID","test-1").get("/api/v1/health")
            .then().statusCode(200).body("data.status",equalTo("UP")).body("correlationId",equalTo("test-1"));
        for (String path : new String[]{"/actuator/env","/v3/api-docs","/api/v1/private"}) {
            given().port(port).get(path).then().statusCode(403);
        }
    }
}
