package com.antonywilson.portfolio.service;

import com.antonywilson.portfolio.dto.EducationDto;
import com.antonywilson.portfolio.dto.ProfileDto;
import com.antonywilson.portfolio.dto.PublicationDto;
import com.antonywilson.portfolio.exception.ResourceNotFoundException;
import com.antonywilson.portfolio.model.Profile;
import com.antonywilson.portfolio.repository.ProfileRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class ProfileService {

    private final ProfileRepository profileRepository;

    public ProfileService(ProfileRepository profileRepository) {
        this.profileRepository = profileRepository;
    }

    public ProfileDto getProfile() {
        Profile profile = profileRepository.findFirstByOrderByIdAsc()
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found."));

        EducationDto education = new EducationDto(
                profile.getEducationDegree(),
                profile.getEducationCollege(),
                profile.getEducationYear(),
                profile.getEducationCgpa()
        );

        List<PublicationDto> publications = profile.getPublications().stream()
                .map(item -> new PublicationDto(item.getTitle(), item.getVenue(), item.getDate(), item.getKind()))
                .toList();

        return new ProfileDto(
                profile.getId(),
                profile.getName(),
                profile.getRole(),
                List.copyOf(profile.getRoles()),
                profile.getTagline(),
                profile.getSummary(),
                List.copyOf(profile.getAbout()),
                profile.getLocation(),
                profile.getOpenTo(),
                profile.getAvailability(),
                profile.getPhone(),
                profile.getPhoneHref(),
                profile.getEmail(),
                profile.getLinkedinUrl(),
                profile.getGithubUrl(),
                profile.getPhotoUrl(),
                profile.getPhotoAlt(),
                profile.getResumeUrl(),
                education,
                publications
        );
    }
}
