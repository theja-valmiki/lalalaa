package com.lalalaa.common;

import org.junit.jupiter.api.Test;
import org.springframework.boot.actuate.health.*;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

class HealthControllerTest {
    @Test void failsClosed() {
        var endpoint = mock(HealthEndpoint.class);
        var controller = new HealthController(endpoint);
        assertEquals(503, controller.status().getStatusCode().value());
        when(endpoint.healthForPath("readiness")).thenReturn(Health.up().build());
        assertEquals(200, controller.status().getStatusCode().value());
    }
}
