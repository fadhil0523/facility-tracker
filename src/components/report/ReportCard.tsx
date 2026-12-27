import { motion } from "framer-motion";
import { MessageSquareReply, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Report, ReportStatus, ReportUrgency } from "@/types";

interface ReportCardProps {
  report: Report;
}

const statusStyle: Record<ReportStatus, { label: string; className: string }> = {
  menunggu: {
    label: "Menunggu",
    className: "bg-blue-500/15 text-blue-700 hover:bg-blue-500/20",
  },
  diproses: {
    label: "Diproses",
    className: "bg-amber-500/15 text-amber-700 hover:bg-amber-500/20",
  },
  selesai: {
    label: "Selesai",
    className: "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/20",
  },
};

const urgencyStyle: Record<ReportUrgency, string> = {
  Biasa: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  Penting: "bg-orange-500/15 text-orange-700",
  Darurat: "bg-red-500/15 text-red-700",
};

export function ReportCard({ report }: ReportCardProps) {
  const status = statusStyle[report.status];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <Card>
        <CardContent className="space-y-3 p-4 sm:p-5">
          {/* Header: Judul & Badge */}
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="space-y-1">
              <h3 className="font-semibold leading-snug">{report.title}</h3>
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <User className="h-3.5 w-3.5" />
                  {report.senderName}
                </span>
                <span>•</span>
                <span>{report.category}</span>
                <span>•</span>
                <span>{report.createdAt}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="secondary" className={urgencyStyle[report.urgency]}>
                {report.urgency}
              </Badge>
              <Badge variant="secondary" className={status.className}>
                {status.label}
              </Badge>
            </div>
          </div>

          {/* Deskripsi Laporan */}
          <p className="text-sm text-muted-foreground leading-relaxed">
            {report.description}
          </p>

          {/* Balasan Ustadz (jika ada) */}
          {report.reply && (
            <div className="rounded-lg border bg-emerald-500/5 p-3 text-sm">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <MessageSquareReply className="h-3.5 w-3.5" />
                Balasan Ustadz / Pengurus
              </div>
              <p className="text-foreground/90">{report.reply}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}