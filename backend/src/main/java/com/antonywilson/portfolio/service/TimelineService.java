package com.antonywilson.portfolio.service;

import com.antonywilson.portfolio.dto.TimelineDto;
import com.antonywilson.portfolio.dto.TimelineEntryDto;
import com.antonywilson.portfolio.model.TimelineEntry;
import com.antonywilson.portfolio.model.TimelineType;
import com.antonywilson.portfolio.repository.TimelineEntryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class TimelineService {

    private final TimelineEntryRepository timelineEntryRepository;

    public TimelineService(TimelineEntryRepository timelineEntryRepository) {
        this.timelineEntryRepository = timelineEntryRepository;
    }

    public TimelineDto getTimeline() {
        List<TimelineEntryDto> experience = timelineEntryRepository
                .findByTypeOrderBySortOrderAsc(TimelineType.EXPERIENCE)
                .stream()
                .map(this::toDto)
                .toList();

        List<TimelineEntryDto> education = timelineEntryRepository
                .findByTypeOrderBySortOrderAsc(TimelineType.EDUCATION)
                .stream()
                .map(this::toDto)
                .toList();

        return new TimelineDto(experience, education);
    }

    private TimelineEntryDto toDto(TimelineEntry entry) {
        return new TimelineEntryDto(
                entry.getId(),
                entry.getTitle(),
                entry.getOrganization(),
                entry.getLocation(),
                entry.getPeriod(),
                entry.isCurrent(),
                entry.getResult(),
                List.copyOf(entry.getBullets())
        );
    }
}
