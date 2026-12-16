package com.antonywilson.portfolio.service;

import com.antonywilson.portfolio.dto.SkillDto;
import com.antonywilson.portfolio.dto.SkillGroupDto;
import com.antonywilson.portfolio.model.Skill;
import com.antonywilson.portfolio.repository.SkillRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@Transactional(readOnly = true)
public class SkillService {

    private final SkillRepository skillRepository;

    public SkillService(SkillRepository skillRepository) {
        this.skillRepository = skillRepository;
    }

    public List<SkillGroupDto> getSkillGroups() {
        List<Skill> skills = skillRepository.findAllByOrderByGroupOrderAscSortOrderAsc();
        Map<String, List<Skill>> grouped = new LinkedHashMap<>();

        for (Skill skill : skills) {
            grouped.computeIfAbsent(skill.getCategory(), key -> new ArrayList<>()).add(skill);
        }

        return grouped.entrySet().stream()
                .map(entry -> {
                    Skill first = entry.getValue().get(0);
                    List<SkillDto> items = entry.getValue().stream()
                            .map(skill -> new SkillDto(
                                    skill.getName(),
                                    skill.getIconKey(),
                                    List.copyOf(skill.getUsedIn())
                            ))
                            .toList();
                    return new SkillGroupDto(
                            entry.getKey(),
                            first.getGroupIcon(),
                            first.getGroupBlurb(),
                            items
                    );
                })
                .toList();
    }
}
