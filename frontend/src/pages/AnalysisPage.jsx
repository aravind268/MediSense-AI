import { useState } from "react";
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ClipboardList,
  HelpCircle,
  Info,
  Stethoscope
} from "lucide-react";
import { UI_TRANSLATIONS } from "../i18n/translations";
import { BiomarkerRangeBar } from "../components/BiomarkerRangeBar";
import { MedicalDisclaimerBanner } from "../components/MedicalDisclaimerBanner";
export const AnalysisPage = ({
  language,
  reports,
  selectedReportId,
  onSelectReport
}) => {
  const t = UI_TRANSLATIONS[language].analysis;
  const [filter, setFilter] = useState("all");
  const activeReport = reports.find((r) => r.id === selectedReportId) ?? reports[0];
  const filteredBiomarkers = activeReport.biomarkers.filter((item) => {
    if (filter === "normal") return item.status === "normal";
    if (filter === "flagged") return item.status !== "normal";
    return true;
  });
  const renderStatusBadge = (status) => {
    if (status === "normal") {
      return <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200">
          <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
          {t.statusNormal}
        </span>;
    }
    if (status === "borderline") {
      return <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
          {t.statusBorderline}
        </span>;
    }
    return <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-800 ring-1 ring-rose-200">
        <AlertTriangle className="h-3.5 w-3.5 text-rose-600" />
        {t.statusAttention}
      </span>;
  };
  return <div className="space-y-6">
      {
    /* Sample Report Switcher */
  }
      <div className="flex flex-wrap items-center gap-2">
        {reports.map((report) => {
    const selected = report.id === activeReport.id;
    return <button
      key={report.id}
      type="button"
      onClick={() => onSelectReport(report.id)}
      className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${selected ? "border-navy-900 bg-navy-900 text-white shadow-xs" : "border-slate-200 bg-white text-slate-700 hover:border-teal-400 hover:text-navy-900"}`}
    >
              {report.title[language]}
            </button>;
  })}
      </div>

      {
    /* Report Summary Card */
  }
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 ring-1 ring-teal-200">
                Sample Report Explanation
              </span>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {activeReport.panelType}
              </span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-navy-900">
              {activeReport.title[language]}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
              <span>{activeReport.labName}</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {activeReport.reportDate}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-navy-900">
            <ClipboardList className="h-4 w-4 text-teal-600" />
            {t.summaryHeading}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {activeReport.summary[language]}
          </p>
        </div>
      </section>

      {
    /* Biomarker Breakdown Section */
  }
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-bold text-navy-900 sm:text-lg">
            {t.biomarkersHeading}
          </h3>
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
            {[
    ["all", t.filterAll],
    ["normal", t.filterNormal],
    ["flagged", t.filterFlagged]
  ].map(([key, label]) => <button
    key={key}
    type="button"
    onClick={() => setFilter(key)}
    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${filter === key ? "bg-teal-600 text-white" : "text-slate-600 hover:text-navy-900"}`}
  >
                {label}
              </button>)}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {filteredBiomarkers.map((marker) => <article
    key={marker.id}
    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
  >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
                    {marker.category}
                  </span>
                  <h4 className="mt-0.5 text-base font-bold text-navy-900">
                    {marker.name}
                  </h4>
                </div>
                {renderStatusBadge(marker.status)}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-3 sm:items-center">
                <div>
                  <div className="text-[11px] font-medium text-slate-500">
                    {t.measuredValue}
                  </div>
                  <div className="mt-0.5 text-lg font-bold text-navy-900">
                    {marker.displayValue}{" "}
                    <span className="text-xs font-medium text-slate-500">
                      {marker.unit}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-medium text-slate-500">
                    {t.referenceRange}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-slate-700">
                    {marker.referenceRangeLabel}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-medium text-slate-400">
                    <span>{marker.referenceMin}</span>
                    <span>{marker.referenceMax}</span>
                  </div>
                  <BiomarkerRangeBar
    value={marker.value}
    min={marker.referenceMin}
    max={marker.referenceMax}
    status={marker.status}
  />
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                {marker.explanation[language]}
              </p>

              <div className="mt-3 flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-xs text-slate-600">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy-800" />
                <span>{marker.uncertaintyNote[language]}</span>
              </div>
            </article>)}
        </div>
      </section>

      {
    /* Questions to Ask Your Doctor */
  }
      <section className="rounded-2xl border border-teal-200/80 bg-teal-50/40 p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
            <Stethoscope className="h-5 w-5" />
          </div>
          <h3 className="text-base font-bold text-navy-900">
            {t.questionsHeading}
          </h3>
        </div>
        <ul className="mt-4 space-y-2.5">
          {activeReport.doctorQuestions[language].map((question) => <li
    key={question}
    className="flex items-start gap-2.5 rounded-xl bg-white p-3.5 text-sm text-slate-700 ring-1 ring-teal-100"
  >
              <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              <span>{question}</span>
            </li>)}
        </ul>
      </section>

      <MedicalDisclaimerBanner language={language} />
    </div>;
};
