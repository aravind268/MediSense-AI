# Backend Package Structure

Planned layered architecture for upcoming backend milestones:

- `config/` — CORS, WebClient/RestClient, and OpenAPI configuration
- `controller/` — REST endpoints for auth, report upload, analysis, and user settings
- `dto/` — Request/response DTOs for API contracts
- `model/` — JPA entities mapped to MySQL tables (`User`, `MedicalReport`, `BiomarkerExplanation`)
- `repository/` — Spring Data JPA repositories
- `security/` — Spring Security filter chain and JWT utility/provider
- `service/` — Apache PDFBox extraction service, Gemini explanation service, and report management
