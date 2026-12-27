import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Facility, FacilityStatus } from "@/types";

interface FacilityCardProps {
  facility: Facility;
  isUstadzMode: boolean;
  onStatusChange: (id: string, status: FacilityStatus) => void;
}

const statusConfig: Record<
  FacilityStatus,
  { label: string; className: string }
> = {
  normal: {
    label: "Normal",
    className: "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/20",
  },
  warning: {
    label: "Perlu Dicek",
    className: "bg-amber-500/15 text-amber-700 hover:bg-amber-500/20",
  },
  broken: {
    label: "Rusak",
    className: "bg-red-500/15 text-red-700 hover:bg-red-500/20",
  },
};

export function FacilityCard({
  facility,
  isUstadzMode,
  onStatusChange,
}: FacilityCardProps) {
  const statusInfo = statusConfig[facility.status];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardContent className="flex h-full flex-col justify-between gap-4 p-4">
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold leading-snug">{facility.name}</h3>
              <Badge variant="secondary" className={statusInfo.className}>
                {statusInfo.label}
              </Badge>
            </div>

            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {facility.location}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {facility.lastUpdated}
              </span>
            </div>
          </div>

          {isUstadzMode && (
            <div className="border-t pt-3">
              <Select
                value={facility.status}
                onValueChange={(value) =>
                  onStatusChange(facility.id, value as FacilityStatus)
                }
              >
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue placeholder="Ubah status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="normal">Normal / Tersedia</SelectItem>
                  <SelectItem value="warning">Perlu Dicek</SelectItem>
                  <SelectItem value="broken">Rusak / Diperbaiki</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}