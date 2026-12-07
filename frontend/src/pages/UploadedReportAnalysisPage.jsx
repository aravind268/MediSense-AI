import { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Languages,
  LoaderCircle,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { reportsApi } from "../services/reportsApi";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { MedicalDisclaimerBanner } from "../components/MedicalDisclaimerBanner";

export const UploadedReportAnalysisPage = ({
  report,
  token,
  language
}) => {
  const [consent, setConsent] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let active = true;

    setAnalysis(null);
    setErrorMessage("");
    setConsent(false);
    setIsLoading(true);

    reportsApi.getAnalysis(token, report.id)
      .then((result) => {
        if (active) setAnalysis(result);
      })
      .catch((error) => {
        if (active) {
          setErrorMessage(error.message || "Unable to load the saved explanation.");
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token, report.id]);

  const handleGenerate = async () => {
    if (!consent || isGenerating) return;

    setIsGenerating(true);
    setErrorMessage("");

    try {
      const result = await reportsApi.analyze(
        token,
        report.id,
        language
      );

      setAnalysis(result);
    } catch (error) {
      setAnalysis(null);
      setErrorMessage(
        error.message || "Unable to generate the explanation. Please try again."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const getLanguageName = (code) => ({
    en: "English",
    te: "Telugu",
    hi: "Hindi"
  }[code] || "English");

  const selectedLanguageName = getLanguageName(language);
  const savedLanguageName = getLanguageName(analysis?.language);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <FileText className="h-5 w-5" />
          </div>

          <div className="min-w-0 flex-1">
            <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-700">
              Uploaded Laboratory Report
            </span>

            <h2 className="mt-2 text-lg font-bold text-navy-900 sm:text-xl">
              {report.reportTitle}
            </h2>

            <p className="mt-1 break-all text-xs text-slate-500">
              {report.originalFilename}
            </p>
          </div>

          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
            {report.status}
          </span>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-teal-600" />
          <h3 className="text-base font-bold text-navy-900">
            AI Report Explanation
          </h3>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Generate an educational explanation of the text extracted from your
          uploaded report. Choose your preferred language using the language
          selector in the top navigation.
        </p>

        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <p className="text-sm font-semibold text-amber-900">
                Your consent is required
              </p>
              <p className="mt-1 text-xs leading-relaxed text-amber-800">
                To generate this explanation, the extracted text from your
                laboratory report will be sent to Google Gemini for processing.
                Do not continue unless you are comfortable sharing this
                information with that service.
              </p>
            </div>
          </div>

          <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-sm text-amber-950">
            <input
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-teal-600"
            />
            <span>
              I understand and consent to sending the extracted text of this
              report to Google Gemini to generate an explanation.
            </span>
          </label>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <Languages className="h-4 w-4 text-teal-600" />
            {analysis
              ? `Saved explanation language: ${savedLanguageName}`
              : `Explanation language: ${selectedLanguageName}`}
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={!consent || isGenerating || isLoading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Generating explanation...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                {analysis ? "Generate Again" : "Generate Explanation"}
              </>
            )}
          </button>
        </div>

        {analysis && (
          <p className="mt-2 text-xs text-slate-500">
            Generate Again will use your currently selected language: {selectedLanguageName}.
          </p>
        )}

        {errorMessage && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}
      </section>

      {isLoading && (
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
          <LoaderCircle className="h-5 w-5 animate-spin text-teal-600" />
          Loading saved explanation...
        </div>
      )}

      {!isLoading && analysis && (
        <section className="rounded-2xl border border-teal-200 bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-teal-600" />
              <h3 className="text-base font-bold text-navy-900">
                Your AI Explanation
              </h3>
            </div>

            <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
              Saved
            </span>
          </div>

          <div className="prose-report pt-5 text-sm leading-7 text-slate-700">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ ...props }) => (
                  <h1 className="mb-4 mt-7 text-xl font-bold text-navy-900 first:mt-0" {...props} />
                ),
                h2: ({ ...props }) => (
                  <h2 className="mb-3 mt-7 border-b border-slate-100 pb-2 text-lg font-bold text-navy-900" {...props} />
                ),
                h3: ({ ...props }) => (
                  <h3 className="mb-2 mt-5 text-base font-bold text-teal-800" {...props} />
                ),
                h4: ({ ...props }) => (
                  <h4 className="mb-2 mt-4 font-semibold text-slate-800" {...props} />
                ),
                p: ({ ...props }) => (
                  <p className="mb-3 leading-7 text-slate-700" {...props} />
                ),
                strong: ({ ...props }) => (
                  <strong className="font-semibold text-slate-900" {...props} />
                ),
                ul: ({ ...props }) => (
                  <ul className="mb-4 ml-5 list-disc space-y-2" {...props} />
                ),
                ol: ({ ...props }) => (
                  <ol className="mb-4 ml-5 list-decimal space-y-2" {...props} />
                ),
                li: ({ ...props }) => (
                  <li className="pl-1 leading-7" {...props} />
                ),
                table: ({ ...props }) => (
                  <div className="my-5 overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full min-w-[650px] border-collapse text-left text-xs sm:text-sm" {...props} />
                  </div>
                ),
                thead: ({ ...props }) => (
                  <thead className="bg-teal-50 text-navy-900" {...props} />
                ),
                th: ({ ...props }) => (
                  <th className="border-b border-slate-200 px-3 py-3 font-semibold" {...props} />
                ),
                td: ({ ...props }) => (
                  <td className="border-t border-slate-100 px-3 py-3 align-top" {...props} />
                ),
                blockquote: ({ ...props }) => (
                  <blockquote className="my-4 border-l-4 border-teal-300 bg-teal-50/60 py-2 pl-4 pr-3 text-slate-700" {...props} />
                ),
                hr: ({ ...props }) => (
                  <hr className="my-6 border-slate-200" {...props} />
                ),
              }}
            >
              {(analysis.analysisText || "").replace(/\\(?=[#*])/g, "")}
            </ReactMarkdown>
          </div>

          {analysis.createdAt && (
            <p className="mt-5 border-t border-slate-100 pt-3 text-xs text-slate-400">
              Generated: {new Date(analysis.createdAt).toLocaleString()}
            </p>
          )}
        </section>
      )}

      <MedicalDisclaimerBanner language={language} />
    </div>
  );
};
