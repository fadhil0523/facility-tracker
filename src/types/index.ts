export type FacilityLocation = "Kamar" | "Lab" | "Umum";
export type FacilityStatus = "normal" | "warning" | "broken";

export interface Facility {
  id: string;
  name: string;
  location: FacilityLocation;
  status: FacilityStatus;
  lastUpdated: string;
}

export type ReportCategory = "Fasilitas" | "Kamar" | "Ibadah" | "Saran";
export type ReportUrgency = "Biasa" | "Penting" | "Darurat";
export type ReportStatus = "menunggu" | "diproses" | "selesai";

export interface Report {
  id: string;
  title: string;
  description: string;
  category: ReportCategory;
  urgency: ReportUrgency;
  status: ReportStatus;
  senderName: string; // Nama asli atau "Anonim"
  reply?: string;     // Balasan dari ustadz/pengurus (opsional)
  createdAt: string;
}
export type UserRole = "siswa" | "admin";

export interface User {
  username: string;
  name: string;
  role: UserRole;
}