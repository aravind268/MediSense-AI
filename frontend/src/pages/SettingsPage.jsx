import { Database, Globe, KeyRound, Server, ShieldAlert } from "lucide-react";
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from "../i18n/translations";
import { MedicalDisclaimerBanner } from "../components/MedicalDisclaimerBanner";
export const SettingsPage = ({
  language,
  onChangeLanguage
}) => {
  const t = UI_TRANSLATIONS[language].settings;
  const backendModules = [
    {
      name: "Spring Boot REST API (Java 21)",
      detail: "Scaffolded in backend/ \u2014 JWT & report endpoints pending",
      icon: <Server className="h-4 w-4 text-navy-800" />
    },
    {
      name: "MySQL Persistence",
      detail: "Schema & JPA entities pending backend milestone",
      icon: <Database className="h-4 w-4 text-navy-800" />
    },
    {
      name: "Apache PDFBox + Google Gemini API",
      detail: "Server-side PDF parsing & multilingual AI pipeline pending",
      icon: <KeyRound className="h-4 w-4 text-navy-800" />
    }
  ];
  return <div className="space-y-6">
      {
    /* Language Settings */
  }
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
    return <button
      key={opt.code}
      type="button"
      onClick={() => onChangeLanguage(opt.code)}
      className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all ${active ? "border-teal-600 bg-teal-50/70 ring-2 ring-teal-500/20" : "border-slate-200 bg-slate-50/50 hover:bg-white"}`}
    >
                <span className="text-sm font-bold text-navy-900">
                  {opt.nativeLabel}
                </span>
                <span className="mt-0.5 text-xs text-slate-500">
                  {opt.label}
                </span>
              </button>;
  })}
        </div>
      </section>

      {
    /* Backend Connection Status */
  }
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <h2 className="text-base font-bold text-navy-900">
          {t.backendCardTitle}
        </h2>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
          {t.backendCardDesc}
        </p>

        <div className="mt-4 space-y-3">
          {backendModules.map((mod) => <div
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
                  <div className="text-xs text-slate-500">{mod.detail}</div>
                </div>
              </div>
              <span className="inline-flex w-fit items-center rounded-full bg-slate-200/80 px-3 py-1 text-xs font-semibold text-slate-700">
                {t.notConnected}
              </span>
            </div>)}
        </div>
      </section>

      {
    /* Security & Clinical Safety Card */
  }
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
    </div>;
};
