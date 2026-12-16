package com.antonywilson.portfolio.dto;

import java.util.List;

public record ProjectDto(
        Long id,
        String slug,
        String title,
        String categoryKey,
        String categoryLabel,
        String tagline,
        String description,
        String coverImage,
        String coverAlt,
        List<String> tech,
        String liveUrl,
        String githubUrl,
        List<String> highlights,
        String overview,
        String challenge,
        List<String> approach,
        String outcome,
        List<String> architecture,
        String linksNote,
        boolean featured,
        Integer sortOrder
) {
}
