package com.antonywilson.portfolio.dto;

import java.util.List;

public record TimelineDto(
        List<TimelineEntryDto> experience,
        List<TimelineEntryDto> education
) {
}
