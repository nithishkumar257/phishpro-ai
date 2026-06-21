import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import LandingPage from "./pages/public/LandingPage";
import AnalyzerPage from "./pages/tools/AnalyzerPage";
import AnalyticsPage from "./pages/dashboard/AnalyticsPage";
import FeaturesPage from "./pages/public/FeaturesPage";
import HistoryPage from "./pages/dashboard/HistoryPage";
import ConfusionMatrixPage from "./pages/tools/ConfusionMatrixPage";
import ThreatIntelligencePage from "./pages/tools/ThreatIntelligencePage";
import DatasetExplorerPage from "./pages/tools/DatasetExplorerPage";
import UserDashboardPage from "./pages/dashboard/UserDashboardPage";
import ReportsPage from "./pages/dashboard/ReportsPage";
import SettingsPage from "./pages/dashboard/SettingsPage";
import AboutPage from "./pages/public/AboutPage";
import InsightsPage from "./pages/tools/InsightsPage";
import AdminPage from "./pages/dashboard/AdminPage";
import HelpPage from "./pages/public/HelpPage";
import ContactPage from "./pages/public/ContactPage";
import { Toaster } from "@/components/ui/sonner";

// Stubs for pages
function StubPage({ title }: { title: string }) {
  return (
    <div className="p-8 h-full flex flex-col items-center justify-center">
      <h1 className="text-3xl font-display font-bold mb-4">{title}</h1>
      <p className="text-muted-foreground">This page is under construction.</p>
    </div>
  );
}

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<LandingPage />} />
            <Route path="analyzer" element={<AnalyzerPage />} />
            <Route path="intelligence" element={<ThreatIntelligencePage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="features" element={<FeaturesPage />} />
            <Route path="history" element={<HistoryPage />} />
            <Route path="confusion-matrix" element={<ConfusionMatrixPage />} />
            <Route path="dataset" element={<DatasetExplorerPage />} />
            <Route path="dashboard" element={<UserDashboardPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="insights" element={<InsightsPage />} />
            <Route path="admin" element={<AdminPage />} />
            <Route path="help" element={<HelpPage />} />
            <Route path="contact" element={<ContactPage />} />
            {/* Catch all */}
            <Route path="*" element={<StubPage title="404 - Not Found" />} />
          </Route>
        </Routes>
      </Router>
      <Toaster theme="dark" position="bottom-right" />
    </>
  );
}

export default App;
