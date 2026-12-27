import type { Facility, Report } from "@/types";

export const initialFacilities: Facility[] = [
  {
    id: "fac-1",
    name: "Dispenser Lt. 1",
    location: "Umum",
    status: "warning",
    lastUpdated: "10 menit lalu",
  },
  {
    id: "fac-2",
    name: "AC Lab Coding A",
    location: "Lab",
    status: "normal",
    lastUpdated: "1 jam lalu",
  },
  {
    id: "fac-3",
    name: "Lampu Kamar 02",
    location: "Kamar",
    status: "broken",
    lastUpdated: "2 jam lalu",
  },
  {
    id: "fac-4",
    name: "WiFi Lantai 2",
    location: "Lab",
    status: "normal",
    lastUpdated: "Baru saja",
  },
  {
    id: "fac-5",
    name: "Mesin Cuci 1",
    location: "Umum",
    status: "normal",
    lastUpdated: "30 menit lalu",
  },
  {
    id: "fac-6",
    name: "Keran Wudhu Barat",
    location: "Umum",
    status: "warning",
    lastUpdated: "3 jam lalu",
  },
];

export const initialReports: Report[] = [
  {
    id: "rep-1",
    title: "Lampu Kamar 02 mati total",
    description: "Lampu utama di kamar 02 kedap-kedip sejak kemarin malam dan pagi ini mati total. Mohon dibantu penggantiannya ustadz.",
    category: "Kamar",
    urgency: "Penting",
    status: "diproses",
    senderName: "Rizky (Kamar 02)",
    reply: "Jazakallah khair laporannya. Nanti siang lampu baru diambilkan di gudang.",
    createdAt: "Hari ini, 07:30",
  },
  {
    id: "rep-2",
    title: "Galon dispenser Lt. 1 tinggal sedikit",
    description: "Air di dispenser lantai 1 hampir habis, takutnya nanti jam istirahat siang tidak cukup.",
    category: "Fasilitas",
    urgency: "Biasa",
    status: "menunggu",
    senderName: "Anonim",
    createdAt: "Hari ini, 09:15",
  },
  {
    id: "rep-3",
    title: "Saran tambahan colokan di Lab B",
    description: "Saat jam praktek coding, beberapa santri di barisan belakang kekurangan stop kontak untuk charger laptop.",
    category: "Saran",
    urgency: "Biasa",
    status: "selesai",
    senderName: "Fajar",
    reply: "Sudah ditambahkan 2 terminal listrik di baris belakang Lab B.",
    createdAt: "Kemarin, 16:00",
  },
];