package com.lalalaa.security;

import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.*;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;

@Configuration
@EnableMethodSecurity
class SecurityConfig {
    @Bean
    SecurityFilterChain filter(HttpSecurity http, Environment env,
            @Value("${app.cors-origins}") List<String> origins) throws Exception {
        var cors = new CorsConfiguration();
        cors.setAllowedOrigins(origins);
        cors.setAllowedMethods(List.of("GET"));
        cors.setAllowedHeaders(List.of("Content-Type", "X-Correlation-ID", "Authorization"));
        cors.setExposedHeaders(List.of("X-Correlation-ID"));
        return http.cors(c -> c.configurationSource(request -> cors))
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(a -> {
                a.requestMatchers(HttpMethod.GET, "/api/v1/health", "/actuator/health",
                    "/actuator/health/liveness", "/actuator/health/readiness").permitAll();
                if (env.matchesProfiles("dev & !prod & !staging")) {
                    a.requestMatchers(HttpMethod.GET, "/swagger-ui.html", "/swagger-ui/**",
                        "/v3/api-docs", "/v3/api-docs/**").permitAll();
                }
                a.anyRequest().denyAll();
            }).build();
    }
}
