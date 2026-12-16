package com.antonywilson.portfolio.dto;

import java.util.List;

public record TimelineEntryDto(
        Long id,
        String title,
        String organization,
        String location,
        String period,
        boolean current,
        String result,
        List<String> bullets
) {
}
