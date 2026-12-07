package com.medisense.ai.dto;

public record UserProfileResponse(
    Long userId,
    String fullName,
    String email,
    String role,
    String preferredLanguage
) {
}