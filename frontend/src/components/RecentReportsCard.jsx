import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  FileText,
  AlertTriangle
} from "lucide-react";
import { UI_TRANSLATIONS } from "../i18n/translations";
export const RecentReportsCard = ({
  reports,
  language,
  onSelectReport,
  onViewAllHistory
}) => {
  const t = UI_TRANSLATIONS[language].recent;
  return <section className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-navy-900 sm:text-lg">
            {t.sectionTitle}
          </h2>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            {t.sectionSubtitle}
          </p>
        </div>
        <button
    type="button"
    onClick={onViewAllHistory}
    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
  >
          {t.viewAllHistory}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="mt-5 space-y-3">
        {reports.map((report) => {
    const flaggedCount = report.biomarkers.filter(
      (b) => b.status !== "normal"
    ).length;
    return <div
      key={report.id}
      className="group rounded-xl border border-slate-200/90 bg-slate-50/50 p-4 transition-all hover:border-teal-300 hover:bg-white hover:shadow-xs"
    >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900/5 text-navy-900">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-navy-900">
                        {report.title[language]}
                      </h3>
                      <span className="rounded-md bg-slate-200/70 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                        {report.panelType}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                      <span>{report.labName}</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {report.reportDate}
                      </span>
                      <span>
                        {report.biomarkers.length} {t.markersLabel}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  {flaggedCount > 0 ? <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 ring-1 ring-amber-200">
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                      {flaggedCount} {t.attentionCount}
                    </span> : <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-800 ring-1 ring-teal-200">
                      <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                      {t.allNormal}
                    </span>}

                  <button
      type="button"
      onClick={() => onSelectReport(report.id)}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors group-hover:border-teal-500 group-hover:bg-teal-600 group-hover:text-white"
    >
                    {t.viewExplanation}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>;
  })}
      </div>
    </section>;
};
