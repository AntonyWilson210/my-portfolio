package com.antonywilson.portfolio.controller;

import com.antonywilson.portfolio.dto.CertificateDto;
import com.antonywilson.portfolio.service.CertificateService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/certificates")
@Tag(name = "Certificates", description = "Certification records and provider filtering")
public class CertificateController {

    private final CertificateService certificateService;

    public CertificateController(CertificateService certificateService) {
        this.certificateService = certificateService;
    }

    @GetMapping
    @Operation(summary = "List certificates, optionally filtered by provider")
    public List<CertificateDto> getCertificates(
            @Parameter(description = "Provider name, e.g. NPTEL, IIT Bombay, Revamp Academy")
            @RequestParam(required = false) String provider
    ) {
        return certificateService.getCertificates(provider);
    }
}
