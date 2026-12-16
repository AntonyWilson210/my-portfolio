package com.antonywilson.portfolio.service;

import com.antonywilson.portfolio.dto.ContactRequest;
import com.antonywilson.portfolio.dto.ContactResponse;
import com.antonywilson.portfolio.model.ContactMessage;
import com.antonywilson.portfolio.repository.ContactMessageRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
public class ContactService {

    private static final Logger log = LoggerFactory.getLogger(ContactService.class);

    private final ContactMessageRepository contactMessageRepository;

    public ContactService(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    @Transactional
    public ContactResponse sendMessage(ContactRequest request) {
        if (request.website() != null && !request.website().isBlank()) {
            log.warn("Discarded contact submission flagged by the honeypot field.");
            return new ContactResponse(null, "Message received.", Instant.now());
        }

        ContactMessage message = new ContactMessage();
        message.setName(request.name().strip());
        message.setEmail(request.email().strip());
        message.setSubject(trimToNull(request.subject()));
        message.setMessage(request.message().strip());

        ContactMessage saved = contactMessageRepository.save(message);
        return new ContactResponse(
                saved.getId(),
                "Message received. Antony will reply by email.",
                saved.getCreatedAt()
        );
    }

    private String trimToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.strip();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
