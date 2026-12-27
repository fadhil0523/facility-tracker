import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Facility, FacilityLocation, FacilityStatus } from "@/types";
import { FacilityCard } from "./FacilityCard";

interface FacilityBoardProps {
  facilities: Facility[];
  isUstadzMode: boolean;
  onStatusChange: (id: string, status: FacilityStatus) => void;
}

const filters: ("Semua" | FacilityLocation)[] = [
  "Semua",
  "Kamar",
  "Lab",
  "Umum",
];

export function FacilityBoard({
  facilities,
  isUstadzMode,
  onStatusChange,
}: FacilityBoardProps) {
  const [activeFilter, setActiveFilter] = useState<"Semua" | FacilityLocation>(
    "Semua"
  );

  const filteredFacilities =
    activeFilter === "Semua"
      ? facilities
      : facilities.filter((item) => item.location === activeFilter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {filters.map((filter) => (
          <Button
            key={filter}
            size="sm"
            variant={activeFilter === filter ? "default" : "outline"}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredFacilities.map((facility) => (
          <FacilityCard
            key={facility.id}
            facility={facility}
            isUstadzMode={isUstadzMode}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>
    </div>
  );
}