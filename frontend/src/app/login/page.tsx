"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api, setToken } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("demo@ustatop.uz");
  const [password, setPassword] = useState("demo1234");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("customer");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setError(null);
    setLoading(true);
    try {
      if (mode === "login") {
        const res = await api.login(email, password);
        setToken(res.access_token);
        localStorage.setItem("ustatop_user", JSON.stringify(res.user));
        router.push("/");
      } else {
        const res = await api.register({
          email,
          password,
          full_name: fullName,
          role,
          language: "uz",
        });
        setToken(res.access_token);
        localStorage.setItem("ustatop_user", JSON.stringify(res.user));
        router.push("/");
      }
    } catch (e: any) {
      setError(e.message || "Xatolik");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-md mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-2">
          {mode === "login" ? "Kirish" : "Ro'yxatdan o'tish"}
        </h1>
        <p className="text-sm text-craft-navy/60 dark:text-white/60 mb-6">
          Demo: demo@ustatop.uz / demo1234
        </p>

        <Card>
          <CardContent className="pt-6 space-y-3">
            <div>
              <label className="text-sm dark:text-white">Email</label>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
            </div>
            <div>
              <label className="text-sm dark:text-white">Parol</label>
              <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
            </div>

            {mode === "register" && (
              <>
                <div>
                  <label className="text-sm dark:text-white">To&apos;liq ism</label>
                  <Input value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </div>
                <div>
                  <label className="text-sm dark:text-white">Rol</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border dark:bg-[#1f303e] dark:text-white dark:border-white/20"
                  >
                    <option value="customer">Mijoz</option>
                    <option value="professional">Usta</option>
                  </select>
                </div>
              </>
            )}

            {error && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-sm">
                {error}
              </div>
            )}

            <Button onClick={submit} disabled={loading} className="w-full">
              {loading ? "Yuklanmoqda..." : mode === "login" ? "Kirish" : "Ro'yxatdan o'tish"}
            </Button>

            <button
              onClick={() => setMode(mode === "login" ? "register" : "login")}
              className="w-full text-sm text-craft-green hover:underline"
            >
              {mode === "login" ? "Hisobingiz yo'qmi? Ro'yxatdan o'ting" : "Hisobingiz bormi? Kirish"}
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
