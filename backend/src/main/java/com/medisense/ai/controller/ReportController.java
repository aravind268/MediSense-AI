package com.medisense.ai.controller;

import com.medisense.ai.dto.ReportResponse;
import com.medisense.ai.dto.ReportAnalysisResponse;
import com.medisense.ai.service.ReportService;
import com.medisense.ai.service.ReportAnalysisService;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final ReportService reportService;
    private final ReportAnalysisService analysisService;

    public ReportController(
            ReportService reportService,
            ReportAnalysisService analysisService) {
        this.reportService = reportService;
        this.analysisService = analysisService;
    }

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ReportResponse> upload(
            @RequestParam("title") String title,
            @RequestParam("file") MultipartFile file,
            Authentication authentication) {

        ReportResponse response = reportService.upload(
                authentication.getName(), title, file);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<ReportResponse>> getMyReports(
            Authentication authentication) {

        return ResponseEntity.ok(
                reportService.getMyReports(authentication.getName()));
    }

    @PostMapping("/{reportId}/analyze")
    public ResponseEntity<ReportAnalysisResponse> analyze(
            @PathVariable Long reportId,
            @RequestParam(defaultValue = "en") String language,
            @RequestParam(defaultValue = "false") boolean consent,
            Authentication authentication) {

        return ResponseEntity.ok(
                analysisService.analyze(
                        authentication.getName(), reportId, language, consent));
    }

    @GetMapping("/{reportId}/analysis")
    public ResponseEntity<ReportAnalysisResponse> getAnalysis(
            @PathVariable Long reportId,
            Authentication authentication) {

        return ResponseEntity.ok(
                analysisService.getAnalysis(authentication.getName(), reportId));
    }
}