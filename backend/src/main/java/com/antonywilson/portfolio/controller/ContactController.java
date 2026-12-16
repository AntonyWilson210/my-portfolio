package com.antonywilson.portfolio.controller;

import com.antonywilson.portfolio.dto.ContactRequest;
import com.antonywilson.portfolio.dto.ContactResponse;
import com.antonywilson.portfolio.service.ContactService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@Tag(name = "Contact", description = "Validated contact form submissions")
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Store a contact form message")
    public ContactResponse createMessage(@Valid @RequestBody ContactRequest request) {
        return contactService.sendMessage(request);
    }
}
