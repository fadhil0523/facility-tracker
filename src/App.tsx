import { useState } from "react";
import { Building2, MessageSquareText, ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/auth/LoginForm";
import { FacilityBoard } from "@/components/facility/FacilityBoard";
import { StatCards } from "@/components/facility/StatCards";
import { Navbar } from "@/components/layout/Navbar";
import { ReportDialog } from "@/components/report/ReportDialog";
import { ReportList } from "@/components/report/ReportList";
import { UstadzPanel } from "@/components/ustadz/UstadzPanel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { initialFacilities, initialReports } from "@/data/mockData";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type {
  Facility,
  FacilityStatus,
  Report,
  ReportStatus,
  User,
} from "@/types";

export default function App() {
  const [currentUser, setCurrentUser] = useLocalStorage<User | null>(
    "facility-tracker-user",
    null
  );
  const [facilities, setFacilities] = useLocalStorage<Facility[]>(
    "facility-tracker-facilities",
    initialFacilities
  );
  const [reports, setReports] = useLocalStorage<Report[]>(
    "facility-tracker-reports",
    initialReports
  );
  const [isReportDialogOpen, setIsReportDialogOpen] = useState(false);

  // Jika belum login, tampilkan halaman Login
  if (!currentUser) {
    return <LoginForm onLogin={setCurrentUser} />;
  }

  const isUstadzMode = currentUser.role === "admin";

  // Ubah status fasilitas (khusus Admin / Ustadz)
  const handleFacilityStatusChange = (id: string, status: FacilityStatus) => {
    setFacilities((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status, lastUpdated: "Baru saja" }
          : item
      )
    );
  };

  // Tambah laporan baru dari modal dialog
  const handleAddReport = (
    newReport: Omit<Report, "id" | "status" | "createdAt">
  ) => {
    const report: Report = {
      ...newReport,
      id: `rep-${Date.now()}`,
      status: "menunggu",
      createdAt: "Baru saja",
    };
    setReports((prev) => [report, ...prev]);
  };

  // Ubah status laporan (khusus Admin / Ustadz)
  const handleUpdateReportStatus = (id: string, status: ReportStatus) => {
    setReports((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  // Balas laporan santri (khusus Admin / Ustadz)
  const handleReplyReport = (id: string, reply: string) => {
    setReports((prev) =>
      prev.map((item) => (item.id === id ? { ...item, reply } : item))
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        currentUser={currentUser}
        onLogout={() => setCurrentUser(null)}
        onOpenReport={() => setIsReportDialogOpen(true)}
      />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Ringkasan Statistik */}
        <StatCards facilities={facilities} reports={reports} />

        {/* Navigasi Tab Utama */}
        <Tabs defaultValue="facilities" className="space-y-4">
          <TabsList>
            <TabsTrigger value="facilities" className="gap-1.5">
              <Building2 className="h-4 w-4" />
              Status Fasilitas
            </TabsTrigger>
            <TabsTrigger value="reports" className="gap-1.5">
              <MessageSquareText className="h-4 w-4" />
              Laporan & Saran
            </TabsTrigger>
            {isUstadzMode && (
              <TabsTrigger value="ustadz" className="gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Kelola Laporan
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="facilities">
            <FacilityBoard
              facilities={facilities}
              isUstadzMode={isUstadzMode}
              onStatusChange={handleFacilityStatusChange}
            />
          </TabsContent>

          <TabsContent value="reports">
            <ReportList reports={reports} />
          </TabsContent>

          {isUstadzMode && (
            <TabsContent value="ustadz">
              <UstadzPanel
                reports={reports}
                onUpdateStatus={handleUpdateReportStatus}
                onReplyReport={handleReplyReport}
              />
            </TabsContent>
          )}
        </Tabs>
      </main>

      {/* Modal Form Buat Laporan */}
      <ReportDialog
        open={isReportDialogOpen}
        onOpenChange={setIsReportDialogOpen}
        onSubmitReport={handleAddReport}
      />
    </div>
  );
}