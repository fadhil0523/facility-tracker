import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Clock, Wrench } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Facility, Report } from "@/types";


interface StatCardsProps {
  facilities: Facility[];
  reports: Report[];
}

export function StatCards({ facilities, reports }: StatCardsProps) {
  const normalCount = facilities.filter((f) => f.status === "normal").length;
  const issueCount = facilities.filter((f) => f.status !== "normal").length;
  const pendingCount = reports.filter((r) => r.status === "menunggu").length;
  const doneCount = reports.filter((r) => r.status === "selesai").length;

  const stats = [
    {
      label: "Fasilitas Normal",
      value: normalCount,
      icon: CheckCircle2,
      color: "text-emerald-600 bg-emerald-500/10",
    },
    {
      label: "Perlu Dicek / Rusak",
      value: issueCount,
      icon: AlertTriangle,
      color: "text-amber-600 bg-amber-500/10",
    },
    {
      label: "Laporan Menunggu",
      value: pendingCount,
      icon: Clock,
      color: "text-blue-600 bg-blue-500/10",
    },
    {
      label: "Laporan Selesai",
      value: doneCount,
      icon: Wrench,
      color: "text-slate-600 bg-slate-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card>
              <CardContent className="flex items-center gap-3 p-4 sm:p-5">
                <div className={`rounded-xl p-2.5 ${stat.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold tracking-tight">
                    {stat.value}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}