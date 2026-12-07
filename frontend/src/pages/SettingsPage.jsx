import { useEffect, useState } from "react";
import { Database, Globe, KeyRound, Server, ShieldAlert } from "lucide-react";
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from "../i18n/translations";
import { MedicalDisclaimerBanner } from "../components/MedicalDisclaimerBanner";

const API_HEALTH_URL = "http://localhost:8080/api/health";

export const SettingsPage = ({ language, onChangeLanguage }) => {
  const t = UI_TRANSLATIONS[language].settings;
  const [apiStatus, setApiStatus] = useState("checking");

  useEffect(() => {
    const controller = new AbortController();

    const checkBackend = async () => {
      try {
        const response = await fetch(API_HEALTH_URL, {
          method: "GET",
          signal: controller.signal,
        });

        setApiStatus(response.ok ? "connected" : "disconnected");
      } catch (error) {
        if (error.name !== "AbortError") {
          setApiStatus("disconnected");
        }
      }
    };

    checkBackend();

    return () => controller.abort();
  }, []);

  const backendModules = [
    {
      name: "Spring Boot REST API (Java 21)",
      detail: "Live backend health check on port 8080.",
      icon: <Server className="h-4 w-4 text-navy-800" />,
      status: apiStatus,
      label:
        apiStatus === "checking"
          ? "Checking..."
          : apiStatus === "connected"
            ? "Connected"
            : "Not Connected",
    },
    {
      name: "MySQL Persistence",
      detail: "MySQL database with Spring Data JPA persistence.",
      icon: <Database className="h-4 w-4 text-navy-800" />,
      status: "integrated",
      label: "Integrated",
    },
    {
      name: "Apache PDFBox",
      detail: "Server-side PDF text extraction and validation.",
      icon: <KeyRound className="h-4 w-4 text-navy-800" />,
      status: "integrated",
      label: "Integrated",
    },
    {
      name: "Google Gemini API",
      detail: "AI-powered laboratory report explanations in English, Telugu and Hindi.",
      icon: <KeyRound className="h-4 w-4 text-navy-800" />,
      status: "integrated",
      label: "Integrated",
    },
  ];

  const statusStyles = {
    checking: "bg-amber-50 text-amber-700",
    connected: "bg-emerald-50 text-emerald-700",
    integrated: "bg-teal-50 text-teal-700",
    disconnected: "bg-rose-50 text-rose-700",
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <Globe className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-navy-900">
              {t.languageCardTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              {t.languageCardDesc}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = language === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLanguage(opt.code)}
                className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all ${
                  active
                    ? "border-teal-600 bg-teal-50/70 ring-2 ring-teal-500/20"
                    : "border-slate-200 bg-slate-50/50 hover:bg-white"
                }`}
              >
                <span className="text-sm font-bold text-navy-900">
                  {opt.nativeLabel}
                </span>
                <span className="mt-0.5 text-xs text-slate-500">
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <h2 className="text-base font-bold text-navy-900">
          {t.backendCardTitle}
        </h2>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
          Live API connectivity and implemented backend integrations.
        </p>

        <div className="mt-4 space-y-3">
          {backendModules.map((mod) => (
            <div
              key={mod.name}
              className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white ring-1 ring-slate-200">
                  {mod.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-navy-900">
                    {mod.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    {mod.detail}
                  </div>
                </div>
              </div>
              <span
                className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[mod.status]}`}
              >
                {mod.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900/5 text-navy-900">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-navy-900">
              {t.privacyCardTitle}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
              {t.privacyCardDesc}
            </p>
          </div>
        </div>
      </section>

      <MedicalDisclaimerBanner language={language} />
    </div>
  );
};