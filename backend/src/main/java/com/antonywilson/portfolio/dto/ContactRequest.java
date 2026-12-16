package com.antonywilson.portfolio.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ContactRequest(
        @Schema(description = "Sender name", example = "Priya Raman")
        @NotBlank(message = "Name is required.")
        @Size(min = 2, max = 80, message = "Name must be between 2 and 80 characters.")
        String name,

        @Schema(description = "Reply-to email address", example = "priya@example.com")
        @NotBlank(message = "Email is required.")
        @Email(message = "Enter a valid email address.")
        @Size(max = 160, message = "Email must be 160 characters or fewer.")
        String email,

        @Schema(description = "Optional subject", example = "Java full-stack role")
        @Size(max = 120, message = "Subject must be 120 characters or fewer.")
        String subject,

        @Schema(description = "Message body", example = "Hello Antony, I would like to discuss a full-stack opening.")
        @NotBlank(message = "Message is required.")
        @Size(min = 10, max = 2000, message = "Message must be between 10 and 2000 characters.")
        String message,

        @Schema(hidden = true)
        @Size(max = 200, message = "Invalid request.")
        String website
) {
}
