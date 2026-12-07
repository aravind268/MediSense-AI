# MediSense AI

> Understand Your Health. Simplify Your Reports.

MediSense AI is a full-stack web application that helps patients understand medical laboratory reports through structured, AI-generated educational explanations.

Users can upload text-based PDF laboratory reports, review extracted report information, and request explanations in English, Telugu, or Hindi.

**Important:** MediSense AI is an educational tool, not a medical diagnostic system. It does not replace professional medical advice, diagnosis, or treatment.

## Key Features

- **User authentication:** Registration, login, and JWT-based authentication.
- **PDF report upload:** Upload and securely store supported laboratory PDF reports.
- **PDF text extraction:** Extract text from supported PDFs using Apache PDFBox.
- **AI-powered explanations:** Generate structured explanations using Google Gemini.
- **Multilingual support:** English, Telugu (తెలుగు), and Hindi (हिन्दी).
- **Report history:** View previously uploaded reports and their analysis status.
- **Saved analysis:** Retrieve previously generated explanations.
- **Privacy-focused design:** Keep API credentials on the backend and restrict report access to the owning user.
- **Medical safety:** Educational disclaimers and explicit consent before AI analysis.

## Application Screenshots

The following screenshots demonstrate the main features of MediSense AI.

| Dashboard | Upload Report |
|---|---|
| ![Dashboard](docs/screenshots/01-dashboard.png) | ![Upload Report](docs/screenshots/02-upload-report.png) |

| Analysis Results | Report History |
|---|---|
| ![Analysis Results](docs/screenshots/03-analysis-results.png) | ![Report History](docs/screenshots/04-report-history.png) |

| Telugu Language Support | Settings |
|---|---|
| ![Telugu Language Support](docs/screenshots/05-language-support.png) | ![Settings](docs/screenshots/06-settings.png) |

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19 (`^19.0.0`), JavaScript, Vite 6 (`^6.2.0`) |
| Styling | Tailwind CSS 4 (`^4.0.9`) |
| Backend | Java 21, Spring Boot 3.4.1 |
| Database | MySQL 8, Spring Data JPA |
| Authentication | Spring Security, JWT, BCrypt |
| AI Integration | Google Gemini API |
| PDF Processing | Apache PDFBox 3.0.3 |
| Build Tools | npm, Maven |

## Application Architecture

```text
                    MediSense AI
                          |
             +------------+------------+
             |                         |
        React Frontend            Spring Boot API
        JavaScript + Vite         Java 21
             |                         |
             |              +----------+----------+
             |              |          |          |
             |          Spring      PDFBox     Gemini API
             |          Security    Extraction  AI Analysis
             |              |
             |          Spring Data JPA
             |              |
             |            MySQL
             |
       Dashboard / Upload
       Analysis / History
       Settings / Languages
```

## Project Structure

```text
MediSense-AI/
|
|-- backend/
|   |-- database/
|   |   |-- migrations/
|   |-- src/
|   |   |-- main/
|   |   |   |-- java/com/medisense/ai/
|   |   |   |-- resources/
|   |   |-- test/
|   |-- pom.xml
|   |-- run-local.ps1
|
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |-- context/
|   |   |-- data/
|   |   |-- i18n/
|   |   |-- pages/
|   |   |-- services/
|   |-- package.json
|   |-- vite.config.js
|
|-- .env.example
|-- .gitignore
|-- README.md
```

## Getting Started

### Prerequisites

- Java 21
- Maven 3.9+
- Node.js and npm
- MySQL 8+
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/aravind268/MediSense-AI.git
cd MediSense-AI
```

### 2. Configure environment variables

Copy the example environment file:

```powershell
Copy-Item .env.example .env
```

Configure the database connection, database credentials, JWT secret, and Gemini API key in the root `.env` file.

Never commit `.env` or expose API keys in frontend code.

### 3. Configure MySQL

Create the database specified by `DB_NAME` in your environment configuration.

Ensure the required `users`, `reports`, and `report_analyses` tables exist and match the backend entities. Apply the SQL migration scripts in `backend/database/migrations/` in order, after the required `users` table is available.

The application uses Hibernate schema validation; it does not automatically create or update the database schema.

### 4. Start the backend

Open PowerShell in the `backend` directory:

```powershell
.\run-local.ps1
```

The script reads the root `.env` file and starts Spring Boot. It uses an installed Maven command when available.

The backend runs on:

```text
http://localhost:8080
```

Health check:

```text
http://localhost:8080/api/health
```

### 5. Start the frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite development URL shown in the terminal, usually:

```text
http://localhost:5173
```

### 6. Build the frontend

```powershell
cd frontend
npm run build
```

## Main API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Backend health check |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Retrieve authenticated user details |
| POST | `/api/reports/upload` | Upload a PDF report |
| GET | `/api/reports` | Retrieve report history |
| POST | `/api/reports/{id}/analyze` | Request AI analysis |
| GET | `/api/reports/{id}/analysis` | Retrieve saved analysis |

Protected endpoints require valid authentication.

## Important Limitations

- PDF upload supports files up to 10 MB.
- The current PDF extraction workflow requires extractable text. Scanned image-only PDFs are not supported because OCR is not implemented.
- AI-generated explanations may be incomplete or inaccurate. Always discuss laboratory results with a qualified healthcare professional.
- The application is intended for educational use and is not a medical device.

## Security and Privacy

- Passwords are stored using BCrypt hashing.
- JWT authentication protects secured API endpoints.
- Report access is restricted to the authenticated report owner.
- Gemini API credentials are configured on the backend.
- Uploaded reports are stored by the backend and should be handled as sensitive personal information.
- Never commit `.env`, API keys, passwords, or real patient reports.

## Testing

The backend includes a Spring Boot test suite.

Run backend tests from the project root:

```powershell
mvn -f backend/pom.xml test
```

Build the frontend:

```powershell
cd frontend
npm run build
```

## Future Improvements

- OCR support for scanned laboratory reports.
- Additional laboratory report formats.
- More extensive automated tests.
- Deployment with production-grade infrastructure.
- Enhanced report visualization and accessibility.

## Author

**Aravind Amaragonda**

GitHub: [@aravind268](https://github.com/aravind268)

---

If you find this project useful, consider giving the repository a star.
