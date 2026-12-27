import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { Report, ReportCategory, ReportUrgency } from "@/types";

interface ReportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmitReport: (newReport: Omit<Report, "id" | "status" | "createdAt">) => void;
}

export function ReportDialog({
  open,
  onOpenChange,
  onSubmitReport,
}: ReportDialogProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<ReportCategory>("Fasilitas");
  const [urgency, setUrgency] = useState<ReportUrgency>("Biasa");
  const [senderName, setSenderName] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    onSubmitReport({
      title: title.trim(),
      description: description.trim(),
      category,
      urgency,
      senderName: isAnonymous ? "Anonim" : senderName.trim() || "Santri",
    });

    // Reset form setelah terkirim
    setTitle("");
    setDescription("");
    setCategory("Fasilitas");
    setUrgency("Biasa");
    setSenderName("");
    setIsAnonymous(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Buat Laporan / Saran</DialogTitle>
          <DialogDescription>
            Sampaikan kendala fasilitas atau saran untuk kenyamanan pondok.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Judul Laporan</label>
            <Input
              placeholder="Contoh: Lampu kamar 03 mati"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Kategori</label>
              <Select
                value={category}
                onValueChange={(val) => setCategory(val as ReportCategory)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Fasilitas">Fasilitas</SelectItem>
                  <SelectItem value="Kamar">Kamar</SelectItem>
                  <SelectItem value="Ibadah">Ibadah</SelectItem>
                  <SelectItem value="Saran">Saran</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">Urgensi</label>
              <Select
                value={urgency}
                onValueChange={(val) => setUrgency(val as ReportUrgency)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Biasa">Biasa</SelectItem>
                  <SelectItem value="Penting">Penting</SelectItem>
                  <SelectItem value="Darurat">Darurat</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium">Detail Pesan</label>
            <Textarea
              placeholder="Jelaskan lokasi atau kondisi fasilitas dengan singkat dan jelas..."
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2 rounded-lg border bg-muted/40 p-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Kirim sebagai Anonim</span>
              <Switch
                checked={isAnonymous}
                onCheckedChange={setIsAnonymous}
              />
            </div>

            {!isAnonymous && (
              <Input
                placeholder="Nama kamu (opsional, misal: Ahmad - Kamar 01)"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
              />
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Batal
            </Button>
            <Button type="submit">Kirim Laporan</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}