package com.antonywilson.portfolio.controller;

import com.antonywilson.portfolio.dto.ProjectDto;
import com.antonywilson.portfolio.service.ProjectService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@Tag(name = "Projects", description = "Project summaries and case studies")
public class ProjectController {

    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    @GetMapping
    @Operation(summary = "List projects")
    public List<ProjectDto> getProjects() {
        return projectService.getProjects();
    }

    @GetMapping("/{slug}")
    @Operation(summary = "Get one project case study by slug")
    public ProjectDto getProject(@PathVariable String slug) {
        return projectService.getProject(slug);
    }
}
