package com.medisense.ai.dto;

import com.medisense.ai.entity.Report;
import java.time.LocalDateTime;

public record ReportResponse(
        Long id,
        String reportTitle,
        String originalFilename,
        Long fileSizeBytes,
        String status,
        LocalDateTime uploadedAt
) {
    public static ReportResponse from(Report report) {
        return new ReportResponse(
                report.getId(),
                report.getReportTitle(),
                report.getOriginalFilename(),
                report.getFileSizeBytes(),
                report.getStatus(),
                report.getUploadedAt()
        );
    }
}