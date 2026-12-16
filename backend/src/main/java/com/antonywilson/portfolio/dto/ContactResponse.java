package com.antonywilson.portfolio.dto;

import java.time.Instant;

public record ContactResponse(
        Long id,
        String message,
        Instant receivedAt
) {
}
