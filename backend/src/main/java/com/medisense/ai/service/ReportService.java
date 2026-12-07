package com.medisense.ai.service;

import com.medisense.ai.dto.ReportResponse;
import com.medisense.ai.entity.Report;
import com.medisense.ai.entity.User;
import com.medisense.ai.repository.ReportRepository;
import com.medisense.ai.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.util.List;

@Service
public class ReportService {

    private static final long MAX_FILE_SIZE = 10L * 1024 * 1024;

    private final UserRepository userRepository;
    private final ReportRepository reportRepository;
    private final ReportStorageService storageService;

    public ReportService(
            UserRepository userRepository,
            ReportRepository reportRepository,
            ReportStorageService storageService) {
        this.userRepository = userRepository;
        this.reportRepository = reportRepository;
        this.storageService = storageService;
    }

    @Transactional
    public ReportResponse upload(
            String authenticatedEmail,
            String title,
            MultipartFile file) {

        User user = userRepository.findByEmail(authenticatedEmail)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        if (title == null || title.isBlank() || title.trim().length() > 150) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Report title is required and must not exceed 150 characters");
        }

        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Please select a PDF file");
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "The maximum file size is 10 MB");
        }

        String filename = file.getOriginalFilename();

        if (filename == null || filename.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid filename");
        }

        // Keep only the filename, not any client-supplied directory path.
        filename = filename.replace('\\', '/');
        filename = filename.substring(filename.lastIndexOf('/') + 1);

        if (!filename.toLowerCase().endsWith(".pdf") || filename.length() > 255) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please upload a PDF file with a valid filename");
        }

        byte[] fileBytes;

        try {
            fileBytes = file.getBytes();
        } catch (IOException exception) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Unable to read the uploaded file");
        }

        String storageKey = storageService.storePdf(fileBytes);

        // Remove the private file if the database transaction rolls back.
        TransactionSynchronizationManager.registerSynchronization(
                new TransactionSynchronization() {
                    @Override
                    public void afterCompletion(int status) {
                        if (status != STATUS_COMMITTED) {
                            storageService.deletePdf(storageKey);
                        }
                    }
                }
        );

        Report report = new Report();
        report.setUser(user);
        report.setReportTitle(title.trim());
        report.setOriginalFilename(filename);
        report.setStorageKey(storageKey);
        report.setContentType("application/pdf");
        report.setFileSizeBytes((long) fileBytes.length);
        report.setStatus("UPLOADED");

        Report savedReport = reportRepository.saveAndFlush(report);

        return ReportResponse.from(savedReport);
    }

    @Transactional(readOnly = true)
    public List<ReportResponse> getMyReports(String authenticatedEmail) {
        User user = userRepository.findByEmail(authenticatedEmail)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        return reportRepository.findByUserIdOrderByUploadedAtDesc(user.getId())
                .stream()
                .map(ReportResponse::from)
                .toList();
    }
}