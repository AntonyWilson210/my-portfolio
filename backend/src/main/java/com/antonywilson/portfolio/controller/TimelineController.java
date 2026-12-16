package com.antonywilson.portfolio.controller;

import com.antonywilson.portfolio.dto.TimelineDto;
import com.antonywilson.portfolio.service.TimelineService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/timeline")
@Tag(name = "Timeline", description = "Experience and education timeline")
public class TimelineController {

    private final TimelineService timelineService;

    public TimelineController(TimelineService timelineService) {
        this.timelineService = timelineService;
    }

    @GetMapping
    @Operation(summary = "Get grouped experience and education entries")
    public TimelineDto getTimeline() {
        return timelineService.getTimeline();
    }
}
