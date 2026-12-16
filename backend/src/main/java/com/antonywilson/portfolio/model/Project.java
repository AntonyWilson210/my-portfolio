package com.antonywilson.portfolio.model;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "projects", uniqueConstraints = @UniqueConstraint(name = "uk_project_slug", columnNames = "slug"))
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 160)
    private String slug;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(name = "category_key", nullable = false, length = 40)
    private String categoryKey;

    @Column(name = "category_label", nullable = false, length = 60)
    private String categoryLabel;

    @Column(length = 400)
    private String tagline;

    @Column(length = 600)
    private String description;

    @Column(name = "cover_image", length = 500)
    private String coverImage;

    @Column(name = "cover_alt", length = 300)
    private String coverAlt;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "project_tech", joinColumns = @JoinColumn(name = "project_id"))
    @Column(name = "tech", length = 80)
    @OrderColumn(name = "sort_order")
    private List<String> tech = new ArrayList<>();

    @Column(name = "live_url", length = 500)
    private String liveUrl;

    @Column(name = "github_url", length = 500)
    private String githubUrl;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "project_highlights", joinColumns = @JoinColumn(name = "project_id"))
    @Column(name = "highlight", length = 300)
    @OrderColumn(name = "sort_order")
    private List<String> highlights = new ArrayList<>();

    @Column(columnDefinition = "TEXT")
    private String overview;

    @Column(columnDefinition = "TEXT")
    private String challenge;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "project_approach", joinColumns = @JoinColumn(name = "project_id"))
    @Column(name = "step", length = 600)
    @OrderColumn(name = "sort_order")
    private List<String> approach = new ArrayList<>();

    @Column(columnDefinition = "TEXT")
    private String outcome;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "project_architecture", joinColumns = @JoinColumn(name = "project_id"))
    @Column(name = "layer_name", length = 80)
    @OrderColumn(name = "sort_order")
    private List<String> architecture = new ArrayList<>();

    @Column(name = "links_note", length = 1000)
    private String linksNote;

    @Column(nullable = false)
    private boolean featured = false;

    @Column(name = "sort_order", nullable = false)
    private Integer sortOrder = 0;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getCategoryKey() {
        return categoryKey;
    }

    public void setCategoryKey(String categoryKey) {
        this.categoryKey = categoryKey;
    }

    public String getCategoryLabel() {
        return categoryLabel;
    }

    public void setCategoryLabel(String categoryLabel) {
        this.categoryLabel = categoryLabel;
    }

    public String getTagline() {
        return tagline;
    }

    public void setTagline(String tagline) {
        this.tagline = tagline;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCoverImage() {
        return coverImage;
    }

    public void setCoverImage(String coverImage) {
        this.coverImage = coverImage;
    }

    public String getCoverAlt() {
        return coverAlt;
    }

    public void setCoverAlt(String coverAlt) {
        this.coverAlt = coverAlt;
    }

    public List<String> getTech() {
        return tech;
    }

    public void setTech(List<String> tech) {
        this.tech = tech;
    }

    public String getLiveUrl() {
        return liveUrl;
    }

    public void setLiveUrl(String liveUrl) {
        this.liveUrl = liveUrl;
    }

    public String getGithubUrl() {
        return githubUrl;
    }

    public void setGithubUrl(String githubUrl) {
        this.githubUrl = githubUrl;
    }

    public List<String> getHighlights() {
        return highlights;
    }

    public void setHighlights(List<String> highlights) {
        this.highlights = highlights;
    }

    public String getOverview() {
        return overview;
    }

    public void setOverview(String overview) {
        this.overview = overview;
    }

    public String getChallenge() {
        return challenge;
    }

    public void setChallenge(String challenge) {
        this.challenge = challenge;
    }

    public List<String> getApproach() {
        return approach;
    }

    public void setApproach(List<String> approach) {
        this.approach = approach;
    }

    public String getOutcome() {
        return outcome;
    }

    public void setOutcome(String outcome) {
        this.outcome = outcome;
    }

    public List<String> getArchitecture() {
        return architecture;
    }

    public void setArchitecture(List<String> architecture) {
        this.architecture = architecture;
    }

    public String getLinksNote() {
        return linksNote;
    }

    public void setLinksNote(String linksNote) {
        this.linksNote = linksNote;
    }

    public boolean isFeatured() {
        return featured;
    }

    public void setFeatured(boolean featured) {
        this.featured = featured;
    }

    public Integer getSortOrder() {
        return sortOrder;
    }

    public void setSortOrder(Integer sortOrder) {
        this.sortOrder = sortOrder;
    }
}
