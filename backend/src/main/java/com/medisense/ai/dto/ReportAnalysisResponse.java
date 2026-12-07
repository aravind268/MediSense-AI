package com.medisense.ai.dto;

import com.medisense.ai.entity.ReportAnalysis;
import java.time.LocalDateTime;

public record ReportAnalysisResponse(
        Long id,
        Long reportId,
        String language,
        String analysisText,
        LocalDateTime createdAt
) {
    public static ReportAnalysisResponse from(ReportAnalysis analysis) {
        return new ReportAnalysisResponse(
                analysis.getId(),
                analysis.getReport().getId(),
                analysis.getLanguage(),
                analysis.getAnalysisText(),
                analysis.getCreatedAt()
        );
    }
}