package com.antonywilson.portfolio.repository;

import com.antonywilson.portfolio.model.Certificate;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CertificateRepository extends JpaRepository<Certificate, Long> {

    List<Certificate> findAllByOrderBySortOrderAsc();

    List<Certificate> findByProviderIgnoreCaseOrderBySortOrderAsc(String provider);
}
