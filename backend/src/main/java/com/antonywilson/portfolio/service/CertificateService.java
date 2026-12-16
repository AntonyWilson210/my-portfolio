package com.antonywilson.portfolio.service;

import com.antonywilson.portfolio.dto.CertificateDto;
import com.antonywilson.portfolio.model.Certificate;
import com.antonywilson.portfolio.repository.CertificateRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class CertificateService {

    private final CertificateRepository certificateRepository;

    public CertificateService(CertificateRepository certificateRepository) {
        this.certificateRepository = certificateRepository;
    }

    public List<CertificateDto> getCertificates(String provider) {
        List<Certificate> certificates = provider == null || provider.isBlank()
                ? certificateRepository.findAllByOrderBySortOrderAsc()
                : certificateRepository.findByProviderIgnoreCaseOrderBySortOrderAsc(provider.trim());
        return certificates.stream().map(this::toDto).toList();
    }

    private CertificateDto toDto(Certificate certificate) {
        return new CertificateDto(
                certificate.getId(),
                certificate.getSlug(),
                certificate.getTitle(),
                certificate.getProvider(),
                certificate.getIssuer(),
                certificate.getYear(),
                certificate.getPeriod(),
                certificate.getScore(),
                certificate.getDistinction(),
                certificate.getImageUrl(),
                certificate.getImageAlt(),
                certificate.getFileUrl(),
                certificate.getCredentialUrl(),
                certificate.isPlaceholder(),
                certificate.isFeatured(),
                certificate.getSortOrder()
        );
    }
}
