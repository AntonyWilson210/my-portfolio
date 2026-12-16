package com.antonywilson.portfolio.model;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "profiles")
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 120)
    private String name;

    @Column(nullable = false, length = 120)
    private String role;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "profile_roles", joinColumns = @JoinColumn(name = "profile_id"))
    @Column(name = "role", nullable = false, length = 120)
    @OrderColumn(name = "sort_order")
    private List<String> roles = new ArrayList<>();

    @Column(length = 300)
    private String tagline;

    @Column(length = 1000)
    private String summary;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "profile_about", joinColumns = @JoinColumn(name = "profile_id"))
    @Column(name = "paragraph", length = 2000)
    @OrderColumn(name = "sort_order")
    private List<String> about = new ArrayList<>();

    @Column(length = 160)
    private String location;

    @Column(length = 200)
    private String openTo;

    @Column(length = 120)
    private String availability;

    @Column(length = 40)
    private String phone;

    @Column(length = 40)
    private String phoneHref;

    @Column(length = 160)
    private String email;

    @Column(length = 500)
    private String linkedinUrl;

    @Column(length = 500)
    private String githubUrl;

    @Column(length = 500)
    private String photoUrl;

    @Column(length = 300)
    private String photoAlt;

    @Column(length = 500)
    private String resumeUrl;

    @Column(length = 160)
    private String educationDegree;

    @Column(length = 200)
    private String educationCollege;

    @Column(length = 20)
    private String educationYear;

    @Column(length = 30)
    private String educationCgpa;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "profile_publications", joinColumns = @JoinColumn(name = "profile_id"))
    @OrderColumn(name = "sort_order")
    private List<Publication> publications = new ArrayList<>();

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public List<String> getRoles() {
        return roles;
    }

    public void setRoles(List<String> roles) {
        this.roles = roles;
    }

    public String getTagline() {
        return tagline;
    }

    public void setTagline(String tagline) {
        this.tagline = tagline;
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public List<String> getAbout() {
        return about;
    }

    public void setAbout(List<String> about) {
        this.about = about;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getOpenTo() {
        return openTo;
    }

    public void setOpenTo(String openTo) {
        this.openTo = openTo;
    }

    public String getAvailability() {
        return availability;
    }

    public void setAvailability(String availability) {
        this.availability = availability;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getPhoneHref() {
        return phoneHref;
    }

    public void setPhoneHref(String phoneHref) {
        this.phoneHref = phoneHref;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getLinkedinUrl() {
        return linkedinUrl;
    }

    public void setLinkedinUrl(String linkedinUrl) {
        this.linkedinUrl = linkedinUrl;
    }

    public String getGithubUrl() {
        return githubUrl;
    }

    public void setGithubUrl(String githubUrl) {
        this.githubUrl = githubUrl;
    }

    public String getPhotoUrl() {
        return photoUrl;
    }

    public void setPhotoUrl(String photoUrl) {
        this.photoUrl = photoUrl;
    }

    public String getPhotoAlt() {
        return photoAlt;
    }

    public void setPhotoAlt(String photoAlt) {
        this.photoAlt = photoAlt;
    }

    public String getResumeUrl() {
        return resumeUrl;
    }

    public void setResumeUrl(String resumeUrl) {
        this.resumeUrl = resumeUrl;
    }

    public String getEducationDegree() {
        return educationDegree;
    }

    public void setEducationDegree(String educationDegree) {
        this.educationDegree = educationDegree;
    }

    public String getEducationCollege() {
        return educationCollege;
    }

    public void setEducationCollege(String educationCollege) {
        this.educationCollege = educationCollege;
    }

    public String getEducationYear() {
        return educationYear;
    }

    public void setEducationYear(String educationYear) {
        this.educationYear = educationYear;
    }

    public String getEducationCgpa() {
        return educationCgpa;
    }

    public void setEducationCgpa(String educationCgpa) {
        this.educationCgpa = educationCgpa;
    }

    public List<Publication> getPublications() {
        return publications;
    }

    public void setPublications(List<Publication> publications) {
        this.publications = publications;
    }
}
