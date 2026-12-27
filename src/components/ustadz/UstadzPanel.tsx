import { useState } from "react";
import { Send, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Report, ReportStatus } from "@/types";

interface UstadzPanelProps {
  reports: Report[];
  onUpdateStatus: (id: string, status: ReportStatus) => void;
  onReplyReport: (id: string, reply: string) => void;
}

export function UstadzPanel({
  reports,
  onUpdateStatus,
  onReplyReport,
}: UstadzPanelProps) {
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const handleSendReply = (id: string) => {
    const text = replyDrafts[id]?.trim();
    if (!text) return;

    onReplyReport(id, text);
    setReplyDrafts((prev) => ({ ...prev, [id]: "" }));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-800 dark:text-emerald-300">
        <ShieldCheck className="h-4 w-4 shrink-0" />
        <span>
          <strong>Mode Ustadz Aktif:</strong> Anda dapat mengubah status laporan
          dan memberikan balasan langsung kepada santri.
        </span>
      </div>

      <div className="space-y-4">
        {reports.map((report) => (
          <Card key={report.id}>
            <CardContent className="space-y-4 p-4 sm:p-5">
              {/* Info Laporan */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold">{report.title}</h3>
                    <Badge variant="outline">{report.urgency}</Badge>
                    <Badge variant="secondary">{report.category}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Dari: {report.senderName} • {report.createdAt}
                  </p>
                </div>

                {/* Dropdown Ubah Status */}
                <Select
                  value={report.status}
                  onValueChange={(value) =>
                    onUpdateStatus(report.id, value as ReportStatus)
                  }
                >
                  <SelectTrigger className="w-[140px] h-9 text-xs">
                    <SelectValue placeholder="Pilih status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="menunggu">Menunggu</SelectItem>
                    <SelectItem value="diproses">Diproses</SelectItem>
                    <SelectItem value="selesai">Selesai</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {report.description}
              </p>

              {/* Balasan sebelumnya jika ada */}
              {report.reply && (
                <div className="rounded-lg bg-muted p-3 text-sm">
                  <p className="text-xs font-semibold text-muted-foreground mb-1">
                    Balasan Saat Ini:
                  </p>
                  <p>{report.reply}</p>
                </div>
              )}

              {/* Form Tulis / Perbarui Balasan */}
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                <Textarea
                  placeholder="Tulis balasan atau tindak lanjut untuk santri..."
                  rows={2}
                  value={replyDrafts[report.id] ?? ""}
                  onChange={(e) =>
                    setReplyDrafts((prev) => ({
                      ...prev,
                      [report.id]: e.target.value,
                    }))
                  }
                  className="text-sm"
                />
                <Button
                  size="sm"
                  onClick={() => handleSendReply(report.id)}
                  className="gap-1.5 shrink-0"
                >
                  <Send className="h-4 w-4" />
                  Kirim Balasan
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}