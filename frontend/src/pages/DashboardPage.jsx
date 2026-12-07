import {
  Activity,
  AlertTriangle,
  ArrowRight,
  FileSpreadsheet,
  Globe,
  UploadCloud
} from "lucide-react";
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from "../i18n/translations";
import { UploadReportCard } from "../components/UploadReportCard";
import { RecentReportsCard } from "../components/RecentReportsCard";
import { MedicalDisclaimerBanner } from "../components/MedicalDisclaimerBanner";
export const DashboardPage = ({
  language,
  reports,
  onChangeLanguage,
  onNavigateUpload,
  onSelectReport,
  onOpenUploadedReport,onViewAllHistory,
  uploadedReports = [],
  onUploadReport,
  isUploading = false,
  uploadMessage = ""
}) => {
  const t = UI_TRANSLATIONS[language];
  const totalBiomarkers = reports.reduce(
    (sum, report) => sum + report.biomarkers.length,
    0
  );
  const flaggedBiomarkers = reports.reduce(
    (sum, report) => sum + report.biomarkers.filter((b) => b.status !== "normal").length,
    0
  );
  const activeLanguageLabel = LANGUAGE_OPTIONS.find((opt) => opt.code === language)?.nativeLabel ?? "English";
  const kpiCards = [
    {
      label: t.dashboard.kpiReports,
      value: String(reports.length),
      icon: <FileSpreadsheet className="h-5 w-5 text-navy-900" />,
      accentBg: "bg-navy-900/5"
    },
    {
      label: t.dashboard.kpiBiomarkers,
      value: String(totalBiomarkers),
      icon: <Activity className="h-5 w-5 text-teal-700" />,
      accentBg: "bg-teal-50"
    },
    {
      label: t.dashboard.kpiAttention,
      value: String(flaggedBiomarkers),
      icon: <AlertTriangle className="h-5 w-5 text-amber-600" />,
      accentBg: "bg-amber-50"
    },
    {
      label: t.dashboard.kpiLanguage,
      value: activeLanguageLabel,
      icon: <Globe className="h-5 w-5 text-teal-700" />,
      accentBg: "bg-teal-50"
    }
  ];
  return <div className="space-y-6">
      {
    /* Preview Mode Notice Strip */
  }
      <div className="rounded-xl border border-teal-200/80 bg-teal-50/70 px-4 py-3 text-xs font-medium text-teal-900 sm:text-sm">
        <span className="mr-2 inline-block rounded-md bg-teal-600 px-2 py-0.5 text-[11px] font-semibold text-white">
          {t.previewBadge}
        </span>
        {t.previewBannerText}
      </div>

      {
    /* Hero Overview Card */
  }
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-900 via-navy-900 to-navy-800 p-6 text-white shadow-sm sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-teal-500/20 px-3 py-1 text-xs font-semibold text-teal-300 ring-1 ring-teal-400/30">
              MediSense AI · {t.brandTagline}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.dashboard.welcomeTitle}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
              {t.dashboard.welcomeSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
    type="button"
    onClick={onNavigateUpload}
    className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-4 py-2.5 text-sm font-semibold text-navy-950 shadow-xs transition-colors hover:bg-teal-400"
  >
              <UploadCloud className="h-4 w-4" />
              {t.dashboard.uploadCta}
            </button>
            <button
    type="button"
    onClick={() => onSelectReport(reports[0].id)}
    className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/15"
  >
              {t.dashboard.viewSampleCta}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {
    /* KPI Metrics Row */
  }
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => <div
    key={card.label}
    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
  >
            <div className="flex items-center justify-between">
              <div
    className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.accentBg}`}
  >
                {card.icon}
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                {t.dashboard.kpiSampleTag}
              </span>
            </div>
            <div className="mt-4 text-2xl font-bold text-navy-900">
              {card.value}
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500">
              {card.label}
            </div>
          </div>)}
      </section>

      {
    /* Main Two-Column Section: Upload Report + Recent Reports */
  }
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
        <div className="min-w-0">
          <UploadReportCard
    language={language}
    onChangeLanguage={onChangeLanguage}
    onExploreSampleAnalysis={() => onSelectReport(reports[0].id)}
            onOpenUploadedReport={onOpenUploadedReport}
            uploadedReports={uploadedReports}
            onUploadReport={onUploadReport}
            isUploading={isUploading}
            uploadMessage={uploadMessage}
  />
        </div>
        <div className="min-w-0">
          <RecentReportsCard
    reports={reports}
    language={language}
    onSelectReport={onSelectReport}
    onViewAllHistory={onViewAllHistory}
  />
        </div>
      </div>

      {
    /* Clinical Uncertainty & Consultation Disclaimer */
  }
      <MedicalDisclaimerBanner language={language} />
    </div>;
};



