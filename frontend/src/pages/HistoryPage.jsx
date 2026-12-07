import { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  FileText,
  Search
} from "lucide-react";
import { UI_TRANSLATIONS } from "../i18n/translations";
import { MedicalDisclaimerBanner } from "../components/MedicalDisclaimerBanner";

const HISTORY_TEXT = {
  en: {
    file: "File",
    uploaded: "Uploaded",
    analyzed: "Analysis saved",
    pending: "Not analyzed",
    empty: "You haven't uploaded any reports yet. Upload a PDF to see it here.",
    noResults: "No reports match your search.",
    open: "Open Report",
    details: "Biomarker details are available when you open an analysis."
  },
  te: {
    file: "ఫైల్",
    uploaded: "అప్‌లోడ్ చేయబడింది",
    analyzed: "వివరణ సేవ్ చేయబడింది",
    pending: "ఇంకా విశ్లేషించలేదు",
    empty: "మీరు ఇంకా నివేదికలను అప్‌లోడ్ చేయలేదు. ఇక్కడ చూడటానికి PDF అప్‌లోడ్ చేయండి.",
    noResults: "మీ శోధనకు సరిపోయే నివేదికలు లేవు.",
    open: "నివేదికను తెరవండి",
    details: "వివరణను తెరిచినప్పుడు బయోమార్కర్ వివరాలు కనిపిస్తాయి."
  },
  hi: {
    file: "फ़ाइल",
    uploaded: "अपलोड की गई",
    analyzed: "विश्लेषण सहेजा गया",
    pending: "विश्लेषण नहीं हुआ",
    empty: "आपने अभी तक कोई रिपोर्ट अपलोड नहीं की है। यहाँ देखने के लिए PDF अपलोड करें।",
    noResults: "आपकी खोज से मेल खाने वाली कोई रिपोर्ट नहीं मिली।",
    open: "रिपोर्ट खोलें",
    details: "विश्लेषण खोलने पर बायोमार्कर की जानकारी उपलब्ध होगी।"
  }
};

export const HistoryPage = ({
  language,
  reports = [],
  onSelectReport
}) => {
  const t = UI_TRANSLATIONS[language].history;
  const copy = HISTORY_TEXT[language] || HISTORY_TEXT.en;
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return reports.filter((report) => {
      const title = report.reportTitle || "";
      const filename = report.originalFilename || "";
      const status = report.status || "";

      return !q ||
        title.toLowerCase().includes(q) ||
        filename.toLowerCase().includes(q) ||
        status.toLowerCase().includes(q);
    });
  }, [reports, query]);

  const formatDate = (value) => {
    if (!value) return "—";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleDateString(
      language === "te" ? "te-IN" : language === "hi" ? "hi-IN" : "en-IN",
      { day: "2-digit", month: "short", year: "numeric" }
    );
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-navy-900">
              {t.sectionTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              {t.sectionSubtitle}
            </p>
          </div>

          {reports.length > 0 && (
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
            </div>
          )}
        </div>

        {reports.length > 0 && (
          <p className="mt-4 text-xs text-slate-500">
            {copy.details}
          </p>
        )}

        {reports.length === 0 ? (
          <div className="py-14 text-center">
            <FileText className="mx-auto h-10 w-10 text-slate-300" />
            <p className="mt-3 text-sm text-slate-600">{copy.empty}</p>
          </div>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="pb-3 pr-4">{t.reportColumn}</th>
                  <th className="pb-3 pr-4">{t.dateColumn}</th>
                  <th className="pb-3 pr-4">{copy.file}</th>
                  <th className="pb-3 pr-4">{t.statusColumn}</th>
                  <th className="pb-3 text-right">{t.actionColumn}</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filtered.map((report) => {
                  const analyzed =
                    String(report.status || "").toUpperCase() === "ANALYZED";

                  return (
                    <tr key={report.id} className="hover:bg-slate-50/70">
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900/5 text-navy-900">
                            <FileText className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="font-semibold text-navy-900">
                              {report.reportTitle || "Untitled report"}
                            </div>
                            <div className="max-w-[260px] truncate text-xs text-slate-500">
                              {report.originalFilename || "PDF report"}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 pr-4 text-xs font-medium text-slate-600">
                        {formatDate(report.uploadedAt)}
                      </td>

                      <td className="py-4 pr-4 text-xs text-slate-600">
                        PDF
                        {report.fileSizeBytes
                          ? ` · ${(report.fileSizeBytes / 1024 / 1024).toFixed(2)} MB`
                          : ""}
                      </td>

                      <td className="py-4 pr-4">
                        {analyzed ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-800 ring-1 ring-teal-200">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {copy.analyzed}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 ring-1 ring-amber-200">
                            <Clock3 className="h-3.5 w-3.5" />
                            {copy.pending}
                          </span>
                        )}
                      </td>

                      <td className="py-4 text-right">
                        <button
                          type="button"
                          onClick={() => onSelectReport(report.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:border-teal-500 hover:bg-teal-600 hover:text-white"
                        >
                          {copy.open}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}

                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-sm text-slate-500">
                      {copy.noResults}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <MedicalDisclaimerBanner language={language} />
    </div>
  );
};
