import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, Lock, LogIn, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { User } from "@/types";

interface LoginFormProps {
  onLogin: (user: User) => void;
}

// Akun demo untuk membedakan siswa & admin (ustadz)
const DEMO_USERS: (User & { password: string })[] = [
  { username: "siswa", password: "123", name: "Rizky (Santri)", role: "siswa" },
  { username: "ustadz", password: "123", name: "Ustadz Ahmad", role: "admin" },
];

export function LoginForm({ onLogin }: LoginFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const foundUser = DEMO_USERS.find(
      (u) =>
        u.username.toLowerCase() === username.trim().toLowerCase() &&
        u.password === password
    );

    if (!foundUser) {
      setError("Username atau password salah. Cek info akun demo di bawah.");
      return;
    }

    onLogin({
      username: foundUser.username,
      name: foundUser.name,
      role: foundUser.role,
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-lg">
          <CardHeader className="space-y-3 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold tracking-tight">
                Facility Tracker
              </CardTitle>
              <CardDescription className="mt-1">
                Masuk untuk memantau fasilitas & menyampaikan laporan
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-5">
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-700">
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Username</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Masukkan username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-9"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder="Masukkan password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-9"
                    required
                  />
                </div>
              </div>

              <Button type="submit" className="w-full gap-2">
                <LogIn className="h-4 w-4" />
                Masuk
              </Button>
            </form>

            {/* Info akun demo supaya gampang dites */}
            <div className="rounded-lg border bg-muted/50 p-3 text-xs text-muted-foreground space-y-1">
              <p className="font-semibold text-foreground">Akun Demo:</p>
              <p>
                • Siswa: <code className="font-mono">siswa</code> / password{" "}
                <code className="font-mono">123</code>
              </p>
              <p>
                • Ustadz (Admin): <code className="font-mono">ustadz</code> /
                password <code className="font-mono">123</code>
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}