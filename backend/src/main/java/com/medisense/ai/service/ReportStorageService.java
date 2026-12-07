package com.medisense.ai.service;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.UUID;

@Service
public class ReportStorageService {

    private final Path storageDirectory;

    public ReportStorageService(
            @Value("${medisense.storage.directory:./storage/reports}")
            String storageDirectory) {
        this.storageDirectory = Path.of(storageDirectory)
                .toAbsolutePath().normalize();
    }

    public String storePdf(byte[] fileBytes) {
        if (fileBytes == null || fileBytes.length < 5
                || fileBytes[0] != '%' || fileBytes[1] != 'P'
                || fileBytes[2] != 'D' || fileBytes[3] != 'F'
                || fileBytes[4] != '-') {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "The uploaded file is not a valid PDF");
        }

        try (PDDocument document = Loader.loadPDF(fileBytes)) {
            if (document.isEncrypted()) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Password-protected PDFs are not supported");
            }

            String text = new PDFTextStripper().getText(document);
            if (text == null || text.isBlank()) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "This PDF has no extractable text. Scanned PDFs require OCR.");
            }

            Files.createDirectories(storageDirectory);

            String key = UUID.randomUUID().toString();
            Path destination = storageDirectory.resolve(key + ".pdf").normalize();

            if (!destination.startsWith(storageDirectory)) {
                throw new ResponseStatusException(
                        HttpStatus.INTERNAL_SERVER_ERROR, "Unable to store report");
            }

            Files.write(destination, fileBytes);
            return key;

        } catch (ResponseStatusException exception) {
            throw exception;
        } catch (IOException exception) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Unable to read this PDF");
        }
    }

    public String extractText(String storageKey) {
        if (storageKey == null
                || !storageKey.matches("[0-9a-fA-F-]{36}")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid report reference");
        }

        Path file = storageDirectory.resolve(storageKey + ".pdf").normalize();

        if (!file.startsWith(storageDirectory) || !Files.isRegularFile(file)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Stored report file not found");
        }

        try (PDDocument document = Loader.loadPDF(file.toFile())) {
            if (document.isEncrypted()) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Password-protected PDFs are not supported");
            }

            String text = new PDFTextStripper().getText(document);

            if (text == null || text.isBlank()) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "No readable text found. Scanned PDFs require OCR.");
            }

            return text;

        } catch (ResponseStatusException exception) {
            throw exception;
        } catch (IOException exception) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Unable to extract PDF text");
        }
    }

    public void deletePdf(String storageKey) {
        try {
            Path file = storageDirectory.resolve(storageKey + ".pdf").normalize();
            if (file.startsWith(storageDirectory)) {
                Files.deleteIfExists(file);
            }
        } catch (IOException ignored) {
            // Do not expose private storage details.
        }
    }
}