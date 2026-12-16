package com.antonywilson.portfolio.dto;

import java.util.List;

public record ProfileDto(
        Long id,
        String name,
        String role,
        List<String> roles,
        String tagline,
        String summary,
        List<String> about,
        String location,
        String openTo,
        String availability,
        String phone,
        String phoneHref,
        String email,
        String linkedinUrl,
        String githubUrl,
        String photoUrl,
        String photoAlt,
        String resumeUrl,
        EducationDto education,
        List<PublicationDto> publications
) {
}
