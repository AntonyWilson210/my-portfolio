package com.antonywilson.portfolio.service;

import com.antonywilson.portfolio.dto.ProjectDto;
import com.antonywilson.portfolio.exception.ResourceNotFoundException;
import com.antonywilson.portfolio.model.Project;
import com.antonywilson.portfolio.repository.ProjectRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class ProjectService {

    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    public List<ProjectDto> getProjects() {
        return projectRepository.findAllByOrderBySortOrderAsc().stream()
                .map(this::toDto)
                .toList();
    }

    public ProjectDto getProject(String slug) {
        Project project = projectRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found: " + slug));
        return toDto(project);
    }

    private ProjectDto toDto(Project project) {
        return new ProjectDto(
                project.getId(),
                project.getSlug(),
                project.getTitle(),
                project.getCategoryKey(),
                project.getCategoryLabel(),
                project.getTagline(),
                project.getDescription(),
                project.getCoverImage(),
                project.getCoverAlt(),
                List.copyOf(project.getTech()),
                project.getLiveUrl(),
                project.getGithubUrl(),
                List.copyOf(project.getHighlights()),
                project.getOverview(),
                project.getChallenge(),
                List.copyOf(project.getApproach()),
                project.getOutcome(),
                List.copyOf(project.getArchitecture()),
                project.getLinksNote(),
                project.isFeatured(),
                project.getSortOrder()
        );
    }
}
