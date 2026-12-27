import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Report, ReportStatus } from "@/types";
import { ReportCard } from "./ReportCard";

interface ReportListProps {
  reports: Report[];
}

const filters: { value: "semua" | ReportStatus; label: string }[] = [
  { value: "semua", label: "Semua" },
  { value: "menunggu", label: "Menunggu" },
  { value: "diproses", label: "Diproses" },
  { value: "selesai", label: "Selesai" },
];

export function ReportList({ reports }: ReportListProps) {
  const [activeFilter, setActiveFilter] = useState<"semua" | ReportStatus>(
    "semua"
  );

  const filteredReports =
    activeFilter === "semua"
      ? reports
      : reports.filter((r) => r.status === activeFilter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {filters.map((filter) => (
          <Button
            key={filter.value}
            size="sm"
            variant={activeFilter === filter.value ? "default" : "outline"}
            onClick={() => setActiveFilter(filter.value)}
          >
            {filter.label}
          </Button>
        ))}
      </div>

      {filteredReports.length === 0 ? (
        <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
          Belum ada laporan di kategori status ini.
        </div>
      ) : (
        <div className="space-y-3">
          {filteredReports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </div>
      )}
    </div>
  );
}