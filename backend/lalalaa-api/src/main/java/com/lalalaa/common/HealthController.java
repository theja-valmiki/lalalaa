package com.lalalaa.common;

import java.util.Map;
import org.slf4j.MDC;
import org.springframework.boot.actuate.health.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
class HealthController {
    private final HealthEndpoint health;

    HealthController(HealthEndpoint health) {
        this.health = health;
    }

    record Result(Map<String,String> data, String correlationId) {}

    @GetMapping("/api/v1/health")
    ResponseEntity<Result> status() {
        var readiness = health.healthForPath("readiness");
        boolean up = readiness != null && Status.UP.equals(readiness.getStatus());
        return ResponseEntity.status(up ? 200 : 503).body(new Result(
            Map.of("status", up ? "UP" : "DOWN"), MDC.get("correlationId")));
    }
}
