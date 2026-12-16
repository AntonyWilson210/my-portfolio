package com.antonywilson.portfolio.dto;

import java.util.List;

public record SkillDto(
        String name,
        String icon,
        List<String> usedIn
) {
}
