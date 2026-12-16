package com.antonywilson.portfolio.repository;

import com.antonywilson.portfolio.model.TimelineEntry;
import com.antonywilson.portfolio.model.TimelineType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TimelineEntryRepository extends JpaRepository<TimelineEntry, Long> {

    List<TimelineEntry> findAllByOrderByTypeAscSortOrderAsc();

    List<TimelineEntry> findByTypeOrderBySortOrderAsc(TimelineType type);
}
