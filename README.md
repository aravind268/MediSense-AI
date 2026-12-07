# MediSense AI

> **Understand Your Health. Simplify Your Reports.**

MediSense AI is an AI-powered medical laboratory report explanation web application. Patients and caregivers can upload blood test PDF reports and receive structured, easy-to-understand educational explanations of their laboratory values in **English**, **Telugu (తెలుగు)**, and **Hindi (हिन्दी)**.

> **Important Medical Disclaimer:** MediSense AI is an educational tool designed to help users understand laboratory terminology and reference ranges. It does **not** provide medical diagnoses, clinical interpretations, or treatment recommendations. Laboratory values must always be interpreted alongside your medical history by a qualified healthcare professional.

---

## Architecture & Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, Lucide Icons |
| **Backend** | Java 21, Spring Boot 3, Maven |
| **Database** | MySQL 8 |
| **AI Integration** | Google Gemini API (server-side only) |
| **PDF Processing** | Apache PDFBox |
| **Authentication** | Spring Security + JWT |

---

## Project Structure

```text
MediSenseAI/
├── frontend/                   # React + Vite web application
│   ├── src/
│   │   ├── components/         # Reusable layout and UI components
│   │   ├── data/               # Clearly isolated sample preview data
│   │   ├── i18n/               # English, Telugu, and Hindi UI translations
│   │   ├── pages/              # Dashboard, Upload, Analysis, History, Settings
│   │   ├── types/              # TypeScript interfaces
│   │   └── App.tsx
│   └── package.json
├── backend/                    # Java 21 + Spring Boot Maven project
│   ├── src/
│   │   ├── main/java/com/medisense/ai/
│   │   └── main/resources/
│   └── pom.xml
├── .env.example                # Environment variable template
├── .gitignore
└── README.md
```

---

## Current Milestone Status

- **Frontend (UI Preview Ready):** Implements the healthcare SaaS dashboard layout, sidebar navigation, responsive design, language switcher (English / Telugu / Hindi), dashboard overview, PDF upload interface, structured biomarker explanation view, report history, and settings using clearly labeled sample preview data.
- **Backend (Scaffolded):** Initial Java 21 + Spring Boot Maven skeleton is in place, ready for database, JWT authentication, Apache PDFBox extraction, and Gemini API integration in upcoming milestones.

---

## Getting Started

### 1. Environment Configuration

Copy `.env.example` to `.env` (and configure backend/frontend environment files as needed):

```bash
cp .env.example .env
```

Never place secret keys (such as `GEMINI_API_KEY` or `JWT_SECRET`) in frontend code or `VITE_*` variables.

### 2. Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Build for production:

```bash
cd frontend
npm run build
```

### 3. Backend (Upcoming Implementation)

Requires **Java 21**, **Maven 3.9+**, and **MySQL 8+**.

```bash
cd backend
mvn spring-boot:run
```
