import { Routes, Route } from "react-router-dom";
import { AppLayout } from "@/components/AppLayout";
import { DashboardPage } from "@/pages/DashboardPage";
import { OpportunityPage } from "@/pages/OpportunityPage";
import { ComparePage } from "@/pages/ComparePage";
import { ArchivePage } from "@/pages/ArchivePage";

export default function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/opportunity/:slug" element={<OpportunityPage />} />
        <Route path="/compare" element={<ComparePage />} />
        <Route path="/archive" element={<ArchivePage />} />
      </Routes>
    </AppLayout>
  );
}
