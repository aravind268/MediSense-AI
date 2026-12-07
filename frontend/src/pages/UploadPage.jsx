import { FileSearch, Languages, LockKeyhole } from "lucide-react";
import { UploadReportCard } from "../components/UploadReportCard";
import { MedicalDisclaimerBanner } from "../components/MedicalDisclaimerBanner";
export const UploadPage = ({
  language,
  onChangeLanguage,
  onExploreSampleAnalysis,
  onUploadReport,
  onOpenUploadedReport,
  isUploading = false,
  uploadMessage = "",
  uploadedReports = []
}) => {
  const pipelineSteps = [
    {
      title: "1. Server-Side PDF Extraction (Apache PDFBox)",
      description: "Uploaded blood test PDFs will be parsed securely inside the Spring Boot backend without exposing document text to third-party client scripts.",
      icon: <FileSearch className="h-5 w-5 text-teal-700" />
    },
    {
      title: "2. Structured Multilingual Explanation (Gemini API)",
      description: "Extracted biomarkers are translated into clear, non-diagnostic explanations in English, Telugu, or Hindi via backend-only API keys.",
      icon: <Languages className="h-5 w-5 text-teal-700" />
    },
    {
      title: "3. Private Storage & Consultation Guidance",
      description: "Reports and explanations are scoped per authenticated user with JWT security and clear reminders to consult a qualified physician.",
      icon: <LockKeyhole className="h-5 w-5 text-teal-700" />
    }
  ];
  return <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <UploadReportCard
    language={language}
    onChangeLanguage={onChangeLanguage}
    onExploreSampleAnalysis={onExploreSampleAnalysis}
            onUploadReport={onUploadReport}
            onOpenUploadedReport={onOpenUploadedReport}
            isUploading={isUploading}
            uploadMessage={uploadMessage}
            uploadedReports={uploadedReports}
  />
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-5">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
            Architecture Overview
          </span>
          <h2 className="mt-3 text-base font-bold text-navy-900 sm:text-lg">
            How MediSense AI Processes Reports
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
            Designed around strict clinical safety and backend-only AI execution.
          </p>

          <div className="mt-5 space-y-4">
            {pipelineSteps.map((step) => <div
    key={step.title}
    className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"
  >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50">
                  {step.icon}
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-navy-900 sm:text-sm">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </div>)}
          </div>
        </aside>
      </div>

      <MedicalDisclaimerBanner language={language} />
    </div>;
};

