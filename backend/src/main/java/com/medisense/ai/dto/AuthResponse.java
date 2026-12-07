package com.medisense.ai.dto;

public record AuthResponse(
    String token,
    String tokenType,
    Long userId,
    String fullName,
    String email,
    String role,
    String preferredLanguage
) {
}