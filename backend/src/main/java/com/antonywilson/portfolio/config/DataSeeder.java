package com.antonywilson.portfolio.config;

import com.antonywilson.portfolio.model.*;
import com.antonywilson.portfolio.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Component
@ConditionalOnProperty(name = "app.seed.enabled", havingValue = "true", matchIfMissing = true)
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final ProfileRepository profileRepository;
    private final SkillRepository skillRepository;
    private final ProjectRepository projectRepository;
    private final CertificateRepository certificateRepository;
    private final TimelineEntryRepository timelineEntryRepository;

    public DataSeeder(
            ProfileRepository profileRepository,
            SkillRepository skillRepository,
            ProjectRepository projectRepository,
            CertificateRepository certificateRepository,
            TimelineEntryRepository timelineEntryRepository
    ) {
        this.profileRepository = profileRepository;
        this.skillRepository = skillRepository;
        this.projectRepository = projectRepository;
        this.certificateRepository = certificateRepository;
        this.timelineEntryRepository = timelineEntryRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (profileRepository.count() == 0) {
            profileRepository.save(profile());
        }
        if (skillRepository.count() == 0) {
            skillRepository.saveAll(skills());
        }
        if (projectRepository.count() == 0) {
            projectRepository.saveAll(projects());
        }
        if (certificateRepository.count() == 0) {
            certificateRepository.saveAll(certificates());
        }
        if (timelineEntryRepository.count() == 0) {
            timelineEntryRepository.saveAll(timelineEntries());
        }
        log.info("Portfolio seed data is present.");
    }

    private Profile profile() {
        Profile profile = new Profile();
        profile.setName("Antony Wilson S");
        profile.setRole("Java Full Stack Developer");
        profile.setRoles(List.of(
                "Java Full Stack Developer",
                "Spring Boot Developer",
                "React Developer"
        ));
        profile.setTagline("I build secure backends and calm, useful interfaces.");
        profile.setSummary("Java Full Stack Developer with a B.E. in Cyber Security (2026), focused on layered Spring Boot services, clean REST APIs, and responsive React interfaces.");
        profile.setAbout(List.of(
                "I am a 2026 B.E. Cyber Security graduate from Paavai Engineering College, Namakkal. My work sits where secure backend engineering meets thoughtful frontend craft: Java and Spring Boot on the server, React and Tailwind CSS in the browser, and MySQL behind the data.",
                "I have built a layered Spring Boot bus booking application, a mobile-based expiry alert system published with IRJET, and a secure AI-assisted land litigation detection concept. I care about readable code, sensible validation, accessible interfaces, and systems that are easy for the next developer to understand."
        ));
        profile.setLocation("Kallakurichi, Tamil Nadu");
        profile.setOpenTo("Open to Coimbatore / Chennai / Bengaluru");
        profile.setAvailability("Open to roles & internships");
        profile.setPhone("+91 9345283609");
        profile.setPhoneHref("+919345283609");
        profile.setEmail("antonywilson210@gmail.com");
        profile.setLinkedinUrl("https://www.linkedin.com/in/antony-wilson-s-a24b3a287");
        profile.setGithubUrl("https://github.com/AntonyWilson210");
        profile.setPhotoUrl("/media/placeholders/Photo.png");
        profile.setPhotoAlt("Portrait of Antony Wilson S");
        profile.setResumeUrl("/resume/Antony Wilson S - Resume (2).pdf");
        profile.setEducationDegree("B.E. Cyber Security");
        profile.setEducationCollege("Paavai Engineering College, Namakkal");
        profile.setEducationYear("2026");
        profile.setEducationCgpa("7.10");
        profile.setPublications(List.of(
                new Publication("Mobile-Based Expiry Alert System", "IRJET", "Nov 2025", "Journal publication"),
                new Publication("Paper", "NCIICAIT 2K25", "2025", "Conference paper"),
                new Publication("Webinar", "CSI", "Jan 2025", "Webinar")
        ));
        return profile;
    }

    private List<Skill> skills() {
        return List.of(
                skill("Backend", "server", "Service layers, domain logic and APIs that stay readable as they grow.", 1, 1,
                        "Core Java", "java", "Bus Booking Application"),
                skill("Backend", "server", "Service layers, domain logic and APIs that stay readable as they grow.", 1, 2,
                        "OOPs", "java", "Bus Booking Application"),
                skill("Backend", "server", "Service layers, domain logic and APIs that stay readable as they grow.", 1, 3,
                        "Spring Boot", "springboot", "Bus Booking Application"),
                skill("Backend", "server", "Service layers, domain logic and APIs that stay readable as they grow.", 1, 4,
                        "REST APIs", "rest", "This portfolio"),
                skill("Backend", "server", "Service layers, domain logic and APIs that stay readable as they grow.", 1, 5,
                        "Maven", "maven", "Bus Booking Application", "This portfolio"),

                skill("Frontend", "layout", "Accessible, responsive interfaces with deliberate spacing and motion.", 2, 1,
                        "HTML5", "html5", "This portfolio"),
                skill("Frontend", "layout", "Accessible, responsive interfaces with deliberate spacing and motion.", 2, 2,
                        "CSS3", "css3", "This portfolio"),
                skill("Frontend", "layout", "Accessible, responsive interfaces with deliberate spacing and motion.", 2, 3,
                        "JavaScript ES6+", "javascript", "This portfolio"),
                skill("Frontend", "layout", "Accessible, responsive interfaces with deliberate spacing and motion.", 2, 4,
                        "React.js", "react", "This portfolio"),
                skill("Frontend", "layout", "Accessible, responsive interfaces with deliberate spacing and motion.", 2, 5,
                        "Tailwind CSS", "tailwind", "This portfolio"),

                skill("Database", "database", "Relational modelling, query design and data integrity with JPA.", 3, 1,
                        "MySQL", "mysql", "This portfolio"),

                skill("Tools", "wrench", "The day-to-day toolkit behind the build, review and deploy loop.", 4, 1,
                        "Git", "git", "This portfolio"),
                skill("Tools", "wrench", "The day-to-day toolkit behind the build, review and deploy loop.", 4, 2,
                        "GitHub", "github", "This portfolio"),
                skill("Tools", "wrench", "The day-to-day toolkit behind the build, review and deploy loop.", 4, 3,
                        "Eclipse", "eclipse", "Java projects"),
                skill("Tools", "wrench", "The day-to-day toolkit behind the build, review and deploy loop.", 4, 4,
                        "VS Code", "vscode", "This portfolio"),
                skill("Tools", "wrench", "The day-to-day toolkit behind the build, review and deploy loop.", 4, 5,
                        "Vite", "vite", "This portfolio")
        );
    }

    private Skill skill(
            String category,
            String groupIcon,
            String groupBlurb,
            int groupOrder,
            int sortOrder,
            String name,
            String iconKey,
            String... usedIn
    ) {
        Skill skill = new Skill();
        skill.setCategory(category);
        skill.setGroupIcon(groupIcon);
        skill.setGroupBlurb(groupBlurb);
        skill.setGroupOrder(groupOrder);
        skill.setName(name);
        skill.setIconKey(iconKey);
        skill.setSortOrder(sortOrder);
        skill.setUsedIn(List.of(usedIn));
        return skill;
    }

    private List<Project> projects() {
        Project bus = new Project();
        bus.setSlug("bus-booking-application");
        bus.setTitle("Bus Booking Application");
        bus.setCategoryKey("backend");
        bus.setCategoryLabel("Backend");
        bus.setTagline("A layered Spring Boot foundation for a bus booking workflow.");
        bus.setDescription("A Spring Boot bus booking application built with a layered architecture and a Maven-managed build.");
        bus.setCoverImage("/media/placeholders/project-bus-booking.svg");
        bus.setCoverAlt("Bus Booking Application cover placeholder with a bus illustration");
        bus.setTech(List.of("Java", "Spring Boot", "Maven"));
        bus.setHighlights(List.of(
                "Layered Spring Boot architecture",
                "Controller, service and repository separation",
                "Maven build lifecycle"
        ));
        bus.setOverview("The Bus Booking Application is a Spring Boot project organised around a layered architecture. Request handling, business logic and data access live in separate parts of the codebase, with Maven managing the build and dependencies.");
        bus.setChallenge("Keep a booking-focused application easy to reason about as responsibilities grow, instead of letting HTTP handling, business rules and persistence blur into one layer.");
        bus.setApproach(List.of(
                "Keep the Spring Boot application structured in distinct layers.",
                "Separate controller, service and repository responsibilities.",
                "Use Maven for a repeatable build and dependency lifecycle."
        ));
        bus.setOutcome("A clean, layered Spring Boot foundation for a bus booking workflow that can be extended with booking, route and payment flows.");
        bus.setArchitecture(List.of("Controller", "Service", "Repository"));
        bus.setLinksNote("A live demo and public repository link have not been supplied for this project yet. The GitHub button opens Antony's GitHub profile.");
        bus.setFeatured(true);
        bus.setSortOrder(1);

        Project expiry = new Project();
        expiry.setSlug("mobile-expiry-alert-system");
        expiry.setTitle("Mobile-Based Expiry Alert System");
        expiry.setCategoryKey("full-stack");
        expiry.setCategoryLabel("Full-Stack");
        expiry.setTagline("Real-time expiry reminders with secure access, published with IRJET.");
        expiry.setDescription("A mobile expiry alert system with real-time notifications and secure access, published in IRJET (Nov 2025).");
        expiry.setCoverImage("/media/placeholders/project-expiry-alert.svg");
        expiry.setCoverAlt("Mobile-Based Expiry Alert System cover placeholder with a phone and alert bell");
        expiry.setTech(List.of("Mobile", "Real-time alerts", "Secure access", "IRJET 2025"));
        expiry.setHighlights(List.of(
                "Real-time expiry alerts",
                "Secure access to user data",
                "IRJET publication, Nov 2025"
        ));
        expiry.setOverview("The Mobile-Based Expiry Alert System is a mobile-focused project that helps users act before something expires. It combines real-time alerting with secure access to the data behind those alerts. The work was published with IRJET in November 2025.");
        expiry.setChallenge("Deliver timely, useful reminders on a mobile device while keeping account and alert information protected.");
        expiry.setApproach(List.of(
                "Design a real-time alert flow around upcoming expiry dates.",
                "Apply secure access controls to user and alert data.",
                "Document the system through an IRJET publication (Nov 2025)."
        ));
        expiry.setOutcome("A mobile expiry alert system with a publication record and a security-first approach to reminder data.");
        expiry.setLinksNote("A live demo and public repository link have not been supplied for this project yet. The GitHub button opens Antony's GitHub profile.");
        expiry.setFeatured(true);
        expiry.setSortOrder(2);

        Project land = new Project();
        land.setSlug("secure-ai-land-litigation-detection");
        land.setTitle("Secure AI-Based Land Litigation Detection System");
        land.setCategoryKey("ai-security");
        land.setCategoryLabel("AI & Security");
        land.setTagline("Verifying land records by survey number, with AI-assisted dispute detection.");
        land.setDescription("A secure system that verifies landowners, tax records and disputes by survey number.");
        land.setCoverImage("/media/placeholders/project-land-litigation.svg");
        land.setCoverAlt("Secure AI-Based Land Litigation Detection System cover placeholder with a scanned land record");
        land.setTech(List.of("AI", "Cyber Security", "Record verification"));
        land.setHighlights(List.of(
                "Survey-number based lookup",
                "Landowner and tax record verification",
                "Dispute detection with secure access"
        ));
        land.setOverview("This project explores a secure, AI-assisted way to review land information. A survey number anchors the lookup, while landowner details, tax records and dispute history are brought together for verification.");
        land.setChallenge("Land records are often split across documents and systems. Reviewing ownership, tax history and disputes together without weakening access control is error-prone.");
        land.setApproach(List.of(
                "Use the survey number as the primary lookup key.",
                "Verify landowner and tax records against the survey entry.",
                "Surface disputes and litigation signals with AI assistance.",
                "Protect sensitive land data with secure access rules."
        ));
        land.setOutcome("A verification concept that brings fragmented land records into one review flow, with security treated as part of the product rather than an add-on.");
        land.setLinksNote("A live demo and public repository link have not been supplied for this project yet. The GitHub button opens Antony's GitHub profile.");
        land.setFeatured(true);
        land.setSortOrder(3);

        return List.of(bus, expiry, land);
    }

    private List<Certificate> certificates() {
        return List.of(
                certificate(
                        "revamp-academy-java-full-stack",
                        "Java Full Stack Development",
                        "Revamp Academy",
                        "Revamp Academy",
                        "2025",
                        "2025",
                        null,
                        null,
                        "/media/placeholders/certificate-revamp.svg",
                        "Java Full Stack Development certificate preview placeholder from Revamp Academy",
                        true,
                        1
                ),
                certificate(
                        "iit-bombay-php-mysql",
                        "PHP & MySQL",
                        "IIT Bombay",
                        "IIT Bombay Spoken Tutorial",
                        "2026",
                        "Jan 2026",
                        "61.11%",
                        null,
                        "/media/placeholders/certificate-php-mysql.svg",
                        "PHP and MySQL certificate preview placeholder from IIT Bombay Spoken Tutorial",
                        true,
                        2
                ),
                certificate(
                        "nptel-iot",
                        "Internet of Things (IoT)",
                        "NPTEL",
                        "IIT Kharagpur",
                        "2025",
                        "Jan – Apr 2025",
                        "71%",
                        "Elite",
                        "/media/placeholders/certificate-nptel-iot.svg",
                        "Internet of Things certificate preview placeholder from NPTEL, IIT Kharagpur",
                        true,
                        3
                ),
                certificate(
                        "nptel-cyber-security-privacy",
                        "Cyber Security and Privacy",
                        "NPTEL",
                        "IIT Madras",
                        "2025",
                        "Jul – Oct 2025",
                        "61%",
                        "Elite",
                        "/media/placeholders/certificate-nptel-cyber.svg",
                        "Cyber Security and Privacy certificate preview placeholder from NPTEL, IIT Madras",
                        false,
                        4
                ),
                certificate(
                        "nptel-cloud-computing",
                        "Cloud Computing",
                        "NPTEL",
                        "IIT Kharagpur",
                        "2025",
                        "Jul – Oct 2025",
                        "54%",
                        null,
                        "/media/placeholders/certificate-nptel-cloud.svg",
                        "Cloud Computing certificate preview placeholder from NPTEL, IIT Kharagpur",
                        false,
                        5
                )
        );
    }

    private Certificate certificate(
            String slug,
            String title,
            String provider,
            String issuer,
            String year,
            String period,
            String score,
            String distinction,
            String imageUrl,
            String imageAlt,
            boolean featured,
            int sortOrder
    ) {
        Certificate certificate = new Certificate();
        certificate.setSlug(slug);
        certificate.setTitle(title);
        certificate.setProvider(provider);
        certificate.setIssuer(issuer);
        certificate.setYear(year);
        certificate.setPeriod(period);
        certificate.setScore(score);
        certificate.setDistinction(distinction);
        certificate.setImageUrl(imageUrl);
        certificate.setImageAlt(imageAlt);
        certificate.setPlaceholder(true);
        certificate.setFeatured(featured);
        certificate.setSortOrder(sortOrder);
        return certificate;
    }

    private List<TimelineEntry> timelineEntries() {
        return List.of(
                timeline(TimelineType.EXPERIENCE, "Java Full Stack Intern", "Xplore IT Corp", "Coimbatore",
                        "Jun 22 — Present", true, null, 1,
                        "Java full-stack internship, currently ongoing.",
                        "Based in Coimbatore, with the internship running through December."),
                timeline(TimelineType.EXPERIENCE, "Java Full Stack Trainee", "Revamp Academy", "Tamil Nadu",
                        "Apr — Aug 2025", false, null, 2,
                        "Java full-stack trainee programme.",
                        "Completed between April and August 2025."),
                timeline(TimelineType.EXPERIENCE, "Cyber Security Intern", "The Red Users", "Tamil Nadu",
                        "May — Jun 2025", false, null, 3,
                        "Cyber security internship.",
                        "Completed between May and June 2025."),
                timeline(TimelineType.EXPERIENCE, "Cybersecurity Simulation", "Tata / Forage", "Remote",
                        "Apr 2025", false, null, 4,
                        "Completed the Tata cybersecurity job simulation on Forage.",
                        "April 2025."),

                timeline(TimelineType.EDUCATION, "B.E. Cyber Security", "Paavai Engineering College", "Namakkal, Tamil Nadu",
                        "Class of 2026", false, "CGPA 7.10", 1,
                        "Bachelor of Engineering in Cyber Security.",
                        "Graduating class of 2026."),
                timeline(TimelineType.EDUCATION, "Higher Secondary Certificate (HSC)", "AKT Academic Matric Hr. Sec. School", "Tamil Nadu",
                        "2022", false, "75%", 2,
                        "Completed higher secondary education in 2022."),
                timeline(TimelineType.EDUCATION, "Secondary School Leaving Certificate (SSLC)", "AKT Memorial High School", "Tamil Nadu",
                        "2020", false, "59.4%", 3,
                        "Completed secondary education in 2020.")
        );
    }

    private TimelineEntry timeline(
            TimelineType type,
            String title,
            String organization,
            String location,
            String period,
            boolean current,
            String result,
            int sortOrder,
            String... bullets
    ) {
        TimelineEntry entry = new TimelineEntry();
        entry.setType(type);
        entry.setTitle(title);
        entry.setOrganization(organization);
        entry.setLocation(location);
        entry.setPeriod(period);
        entry.setCurrent(current);
        entry.setResult(result);
        entry.setBullets(List.of(bullets));
        entry.setSortOrder(sortOrder);
        return entry;
    }
}
