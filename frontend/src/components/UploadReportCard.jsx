import { useRef, useState } from "react";
import {
  ArrowRight,
  FileCheck2,
  Info,
  LoaderCircle,
  Trash2,
  UploadCloud,
  FileText
} from "lucide-react";
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from "../i18n/translations";

const MAX_FILE_BYTES = 10 * 1024 * 1024;

export const UploadReportCard = ({
  language,
  onChangeLanguage,
  onExploreSampleAnalysis,
  onUploadReport,
  onOpenUploadedReport,
  isUploading = false,
  uploadMessage = "",
  uploadedReports = []
}) => {
  const t = UI_TRANSLATIONS[language].upload;
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [reportLabel, setReportLabel] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);

  const validateAndSetFile = (file) => {
    if (!file) return;

    setErrorMessage(null);

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setSelectedFile(null);
      setErrorMessage(t.invalidTypeError);
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setSelectedFile(null);
      setErrorMessage(t.fileTooLargeError);
      return;
    }

    setSelectedFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    validateAndSetFile(e.dataTransfer.files?.[0]);
  };

  const handleUpload = async () => {
    setErrorMessage(null);

    if (!selectedFile) {
      setErrorMessage("Please select a PDF file first.");
      return;
    }

    const title = reportLabel.trim();

    if (!title) {
      setErrorMessage("Please enter a report title.");
      return;
    }

    if (title.length > 150) {
      setErrorMessage("Report title must be 150 characters or fewer.");
      return;
    }

    const success = await onUploadReport(selectedFile, title);

    if (success) {
      setSelectedFile(null);
      setReportLabel("");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const formatBytes = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };


  const getDisplayReportTitle = (report) => {
    const title = (report.reportTitle || "").trim();
    const genericTitles = ["m", "liquid", "report", "medical", "cbc"];

    if (title && !genericTitles.includes(title.toLowerCase())) {
      return title;
    }

    const filename = (report.originalFilename || "").replace(/\.pdf$/i, "");
    const readable = filename
      .replace(/[_-]+/g, " ")
      .replace(/\bmedisense\b/gi, "")
      .replace(/\bai\b/gi, "AI")
      .replace(/\s+/g, " ")
      .trim();

    return readable || "Uploaded Laboratory Report";
  };
  const formatDate = (value) => {
    if (!value) return "Date unavailable";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Date unavailable";

    return date.toLocaleDateString();
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-navy-900 sm:text-lg">
            {t.sectionTitle}
          </h2>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            {t.sectionSubtitle}
          </p>
        </div>
      </div>

      {/* Metadata and language controls */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="report-label-input"
            className="block text-xs font-semibold text-slate-700"
          >
            {t.reportTitleLabel}
          </label>
          <input
            id="report-label-input"
            type="text"
            maxLength={150}
            value={reportLabel}
            onChange={(e) => setReportLabel(e.target.value)}
            placeholder={t.reportTitlePlaceholder}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
        </div>

        <div>
          <span className="block text-xs font-semibold text-slate-700">
            {t.languageLabel}
          </span>
          <div className="mt-1.5 grid grid-cols-3 gap-2">
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = language === opt.code;

              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLanguage(opt.code)}
                  className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "border-teal-600 bg-teal-50 text-teal-700"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-white"
                  }`}
                >
                  {opt.nativeLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Drag and drop PDF zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`mt-5 rounded-2xl border-2 border-dashed p-6 text-center transition-colors sm:p-8 ${
          isDragging
            ? "border-teal-500 bg-teal-50/70"
            : "border-slate-200 bg-slate-50/60 hover:border-teal-400/70 hover:bg-slate-50"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          className="hidden"
          onChange={(e) => validateAndSetFile(e.target.files?.[0])}
        />

        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 ring-1 ring-teal-200/80">
          <UploadCloud className="h-6 w-6" />
        </div>

        <p className="mt-3 text-sm font-semibold text-navy-900">
          {t.dropTitle}
        </p>
        <p className="mt-1 text-xs text-slate-500">{t.dropSubtitle}</p>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
        >
          <UploadCloud className="h-4 w-4" />
          {t.selectFileBtn}
        </button>
      </div>

      {errorMessage && (
        <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
          {errorMessage}
        </div>
      )}

      {uploadMessage && (
        <div
          className={`mt-3 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
            uploadMessage.startsWith("Report uploaded")
              ? "border-teal-200 bg-teal-50 text-teal-700"
              : "border-rose-200 bg-rose-50 text-rose-700"
          }`}
        >
          {uploadMessage}
        </div>
      )}

      {/* Selected file and upload action */}
      {selectedFile && (
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-teal-200 bg-teal-50/50 p-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-100 text-teal-700">
                <FileCheck2 className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-teal-800">
                  {t.selectedFileHeading}
                </p>
                <p className="truncate text-sm font-medium text-navy-900">
                  {selectedFile.name}{" "}
                  <span className="text-xs font-normal text-slate-500">
                    ({formatBytes(selectedFile.size)})
                  </span>
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled={isUploading}
              onClick={() => {
                setSelectedFile(null);
                if (fileInputRef.current) fileInputRef.current.value = "";
              }}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.clearFile}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleUpload}
            disabled={isUploading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isUploading ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Uploading securely...
              </>
            ) : (
              <>
                <UploadCloud className="h-4 w-4" />
                Upload Report
              </>
            )}
          </button>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy-800" />
              <div>
                <p className="text-xs font-semibold text-navy-900">
                  Secure report storage
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Your PDF will be stored privately and linked to your account.
                  Report explanation and biomarker extraction are not yet enabled.
                </p>
                <button
                  type="button"
                  onClick={onExploreSampleAnalysis}
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800"
                >
                  {t.exploreSampleBtn}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reports stored for this account */}
      <div className="mt-6 border-t border-slate-100 pt-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-navy-900">
            Your Uploaded Reports
          </h3>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
            {uploadedReports.length}
          </span>
        </div>

        {uploadedReports.length === 0 ? (
          <p className="mt-3 rounded-xl bg-slate-50 px-3.5 py-4 text-xs text-slate-500">
            You haven't uploaded any reports yet.
          </p>
        ) : (
          <div className="mt-3 space-y-2">
            {uploadedReports.map((report) => (
              <div
                key={report.id}
                className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-3 rounded-xl border border-slate-200 p-3 sm:p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0 self-center">
                  <p className="break-words text-sm font-semibold text-navy-900">
                    {getDisplayReportTitle(report)}
                  </p>
                  <p className="break-all text-xs text-slate-500">
                    {report.originalFilename}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {formatDate(report.uploadedAt)}
                    {report.fileSizeBytes
                      ? ` · ${formatBytes(report.fileSizeBytes)}`
                      : ""}
                  </p>
                </div>
                <div className="col-span-2 flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[10px] font-semibold text-teal-700">
                    {report.status || "UPLOADED"}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenUploadedReport?.(report.id)}
                    className="inline-flex min-h-9 flex-1 items-center justify-center rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-700 transition-colors hover:bg-teal-100 sm:flex-none"
                  >
                    View / Generate Explanation
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};



