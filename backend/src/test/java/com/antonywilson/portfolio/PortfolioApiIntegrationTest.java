package com.antonywilson.portfolio;

import com.antonywilson.portfolio.repository.ContactMessageRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("local")
class PortfolioApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ContactMessageRepository contactMessageRepository;

    @BeforeEach
    void clearMessages() {
        contactMessageRepository.deleteAll();
    }

    @Test
    void healthEndpointReportsUp() throws Exception {
        mockMvc.perform(get("/api/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"))
                .andExpect(jsonPath("$.service").value("portfolio-api"));
    }

    @Test
    void profileEndpointReturnsOwnerData() throws Exception {
        mockMvc.perform(get("/api/profile"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Antony Wilson S"))
                .andExpect(jsonPath("$.role").value("Java Full Stack Developer"))
                .andExpect(jsonPath("$.roles", hasSize(3)))
                .andExpect(jsonPath("$.publications", hasSize(3)))
                .andExpect(jsonPath("$.education.year").value("2026"));
    }

    @Test
    void skillsAreGroupedByCategory() throws Exception {
        mockMvc.perform(get("/api/skills"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(4)))
                .andExpect(jsonPath("$[0].category").value("Backend"))
                .andExpect(jsonPath("$[0].skills", hasSize(5)))
                .andExpect(jsonPath("$[3].category").value("Tools"));
    }

    @Test
    void projectsListAndDetailAreAvailable() throws Exception {
        mockMvc.perform(get("/api/projects"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(3)))
                .andExpect(jsonPath("$[0].slug").value("bus-booking-application"));

        mockMvc.perform(get("/api/projects/bus-booking-application"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Bus Booking Application"))
                .andExpect(jsonPath("$.architecture", contains("Controller", "Service", "Repository")));
    }

    @Test
    void unknownProjectReturnsJson404() throws Exception {
        mockMvc.perform(get("/api/projects/does-not-exist"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.message", containsString("Project not found")));
    }

    @Test
    void certificatesCanBeFilteredByProvider() throws Exception {
        mockMvc.perform(get("/api/certificates"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(5)));

        mockMvc.perform(get("/api/certificates").param("provider", "NPTEL"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(3)))
                .andExpect(jsonPath("$[0].provider").value("NPTEL"));
    }

    @Test
    void timelineReturnsGroupedExperienceAndEducation() throws Exception {
        mockMvc.perform(get("/api/timeline"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.experience", hasSize(4)))
                .andExpect(jsonPath("$.education", hasSize(3)))
                .andExpect(jsonPath("$.experience[0].current").value(true));
    }

    @Test
    void validContactMessageIsStored() throws Exception {
        String payload = """
                {
                  "name": "Priya Raman",
                  "email": "priya@example.com",
                  "subject": "Java full-stack role",
                  "message": "Hello Antony, I would like to discuss a full-stack opening.",
                  "website": ""
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.receivedAt").exists());

        org.assertj.core.api.Assertions.assertThat(contactMessageRepository.count()).isEqualTo(1);
    }

    @Test
    void invalidContactMessageReturnsFieldErrors() throws Exception {
        String payload = """
                {
                  "name": "A",
                  "email": "not-an-email",
                  "message": "short",
                  "website": ""
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.fieldErrors.name").exists())
                .andExpect(jsonPath("$.fieldErrors.email").exists())
                .andExpect(jsonPath("$.fieldErrors.message").exists());

        org.assertj.core.api.Assertions.assertThat(contactMessageRepository.count()).isZero();
    }

    @Test
    void honeypotSubmissionIsDiscarded() throws Exception {
        String payload = """
                {
                  "name": "Spam Bot",
                  "email": "bot@example.com",
                  "subject": "Spam",
                  "message": "This message should never be stored in the database.",
                  "website": "https://spam.example.com"
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").doesNotExist());

        org.assertj.core.api.Assertions.assertThat(contactMessageRepository.count()).isZero();
    }

    @Test
    void corsPreflightAllowsFrontendOrigin() throws Exception {
        mockMvc.perform(options("/api/profile")
                        .header("Origin", "http://localhost:5173")
                        .header("Access-Control-Request-Method", "GET"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:5173"));
    }

    @Test
    void openApiDocumentIsPublished() throws Exception {
        mockMvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.info.title", containsString("Portfolio API")));
    }
}
