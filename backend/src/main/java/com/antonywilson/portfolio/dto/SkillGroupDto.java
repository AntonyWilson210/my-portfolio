package com.antonywilson.portfolio.dto;

import java.util.List;

public record SkillGroupDto(
        String category,
        String icon,
        String blurb,
        List<SkillDto> skills
) {
}
