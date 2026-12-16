package com.antonywilson.portfolio.dto;

public record CertificateDto(
        Long id,
        String slug,
        String title,
        String provider,
        String issuer,
        String year,
        String period,
        String score,
        String distinction,
        String imageUrl,
        String imageAlt,
        String fileUrl,
        String credentialUrl,
        boolean placeholder,
        boolean featured,
        Integer sortOrder
) {
}
