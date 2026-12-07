package com.medisense.ai.repository;

import com.medisense.ai.entity.ReportAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ReportAnalysisRepository
        extends JpaRepository<ReportAnalysis, Long> {

    Optional<ReportAnalysis> findByReport_Id(Long reportId);
}