import { Building2, LogOut, Plus, ShieldCheck, User as UserIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { User } from "@/types";

interface NavbarProps {
  currentUser: User;
  onLogout: () => void;
  onOpenReport: () => void;
}

export function Navbar({
  currentUser,
  onLogout,
  onOpenReport,
}: NavbarProps) {
  const isAdmin = currentUser.role === "admin";

  return (
    <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Kiri: Logo & Judul */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight tracking-tight">
              Facility Tracker
            </h1>
            <p className="text-xs text-muted-foreground">
              Pantau Fasilitas & Saran Santri
            </p>
          </div>
        </div>

        {/* Kanan: Info User, Tombol Lapor, Logout */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2 rounded-full border bg-muted/50 px-3 py-1.5 sm:flex">
            {isAdmin ? (
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            ) : (
              <UserIcon className="h-4 w-4 text-muted-foreground" />
            )}
            <span className="text-xs font-medium">{currentUser.name}</span>
            <Badge
              variant="secondary"
              className={
                isAdmin
                  ? "bg-emerald-500/15 text-emerald-700 text-[10px]"
                  : "text-[10px]"
              }
            >
              {isAdmin ? "Admin" : "Siswa"}
            </Badge>
          </div>

          <Button onClick={onOpenReport} size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Buat Laporan</span>
            <span className="sm:hidden">Lapor</span>
          </Button>

          <Button
            onClick={onLogout}
            size="sm"
            variant="outline"
            className="gap-1.5"
            title="Keluar"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Keluar</span>
          </Button>
        </div>
      </div>
    </header>
  );
}