package com.antonywilson.portfolio.repository;

import com.antonywilson.portfolio.model.Skill;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SkillRepository extends JpaRepository<Skill, Long> {

    List<Skill> findAllByOrderByGroupOrderAscSortOrderAsc();
}
