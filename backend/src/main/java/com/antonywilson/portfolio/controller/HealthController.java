package com.antonywilson.portfolio.controller;

import com.antonywilson.portfolio.dto.HealthResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;

@RestController
@RequestMapping("/api/health")
@Tag(name = "Health", description = "Service health check")
public class HealthController {

    private final String serviceName;

    public HealthController(@Value("${spring.application.name:portfolio-api}") String serviceName) {
        this.serviceName = serviceName;
    }

    @GetMapping
    @Operation(summary = "Health check for uptime monitors and the frontend")
    public HealthResponse health() {
        return new HealthResponse("UP", serviceName, Instant.now());
    }
}
