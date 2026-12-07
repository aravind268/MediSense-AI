import { useEffect, useState } from "react";
import { SAMPLE_LAB_REPORTS } from "./data/sampleReports";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { DashboardPage } from "./pages/DashboardPage";
import { UploadPage } from "./pages/UploadPage";
import { AnalysisPage } from "./pages/AnalysisPage";
import { UploadedReportAnalysisPage } from "./pages/UploadedReportAnalysisPage";
import { HistoryPage } from "./pages/HistoryPage";
import { SettingsPage } from "./pages/SettingsPage";
import AuthPage from "./pages/AuthPage";
import { useAuth } from "./context/AuthContext";
import { reportsApi } from "./services/reportsApi";

export const App = () => {
  const { user, token, loading, logout } = useAuth();

  const [activeSection, setActiveSection] = useState("dashboard");
  const [language, setLanguage] = useState("en");
  const [selectedReportId, setSelectedReportId] = useState(
    SAMPLE_LAB_REPORTS[0].id
  );
  const [selectedUploadedReportId, setSelectedUploadedReportId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [uploadedReports, setUploadedReports] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");

  useEffect(() => {
    setUploadedReports([]);

    if (!token) return;

    let active = true;

    reportsApi.list(token)
      .then((reports) => {
        if (active) setUploadedReports(reports);
      })
      .catch(() => {
        if (active) setUploadedReports([]);
      });

    return () => {
      active = false;
    };
  }, [token]);

  const handleUploadReport = async (file, title) => {
    setIsUploading(true);
    setUploadMessage("");

    try {
      const report = await reportsApi.upload(token, file, title);
      setUploadedReports((previous) => [report, ...previous]);
      setUploadMessage("Report uploaded and securely stored successfully.");
      return true;
    } catch (error) {
      setUploadMessage(error.message || "Upload failed. Please try again.");
      return false;
    } finally {
      setIsUploading(false);
    }
  };

  const handleOpenReportAnalysis = (reportId) => {
    setSelectedUploadedReportId(null);
    setSelectedReportId(reportId);
    setActiveSection("analysis");
  };

  const handleOpenUploadedReportAnalysis = (reportId) => {
    setSelectedUploadedReportId(reportId);
    setActiveSection("analysis");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-teal-600" />
          <p className="mt-4 text-sm font-medium text-slate-600">
            Loading MediSense AI...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  const selectedUploadedReport = uploadedReports.find(
    (report) => report.id === selectedUploadedReportId
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:pl-64">
      <Sidebar
        activeSection={activeSection}
        onNavigate={(section) => {
          setActiveSection(section);
          if (section !== "analysis") {
            setSelectedUploadedReportId(null);
          }
        }}
        language={language}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-h-screen min-w-0 flex-col">
        <TopBar
          activeSection={activeSection}
          language={language}
          onChangeLanguage={setLanguage}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          user={user}
          onLogout={logout}
        />

        <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {activeSection === "dashboard" && (
            <DashboardPage
              language={language}
              reports={SAMPLE_LAB_REPORTS}
              uploadedReports={uploadedReports}
              onUploadReport={handleUploadReport}
              isUploading={isUploading}
              uploadMessage={uploadMessage}
              onChangeLanguage={setLanguage}
              onNavigateUpload={() => setActiveSection("upload")}
              onSelectReport={handleOpenReportAnalysis}
              onOpenUploadedReport={handleOpenUploadedReportAnalysis}
              onViewAllHistory={() => setActiveSection("history")}
            />
          )}

          {activeSection === "upload" && (
            <UploadPage
              language={language}
              uploadedReports={uploadedReports}
              onUploadReport={handleUploadReport}
              isUploading={isUploading}
              uploadMessage={uploadMessage}
              onChangeLanguage={setLanguage}
              onExploreSampleAnalysis={() =>
                handleOpenReportAnalysis(SAMPLE_LAB_REPORTS[0].id)
              }
              onOpenUploadedReport={handleOpenUploadedReportAnalysis}
            />
          )}

          {activeSection === "analysis" && (
            selectedUploadedReport ? (
              <UploadedReportAnalysisPage
                report={selectedUploadedReport}
                token={token}
                language={language}
              />
            ) : selectedUploadedReportId ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
                This uploaded report is not available in your current report list.
                Please return to Upload Reports and select it again.
              </div>
            ) : (
              <AnalysisPage
                language={language}
                reports={SAMPLE_LAB_REPORTS}
                selectedReportId={selectedReportId}
                onSelectReport={setSelectedReportId}
              />
            )
          )}

          {activeSection === "history" && (
            <HistoryPage
              language={language}
              reports={uploadedReports}
              onSelectReport={handleOpenUploadedReportAnalysis}
            />
          )}

          {activeSection === "settings" && (
            <SettingsPage
              language={language}
              onChangeLanguage={setLanguage}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;




