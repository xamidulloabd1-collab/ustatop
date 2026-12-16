"use client";
import { Header } from "@/components/layout/header";
import { useAppStore } from "@/store/appStore";
import { t, Lang } from "@/i18n/translations";
import { Card, CardContent } from "@/components/ui/card";
import { REGIONS } from "@/db/seed";

type Theme = "light" | "dark" | "system";
type Role = "customer" | "professional" | "admin";

export default function SettingsPage() {
  const { lang, setLang, theme, setTheme, region, setRegion, activeRole, setRole } = useAppStore();
  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-6">
          {t(lang, "settings")}
        </h1>
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div>
              <label className="text-sm dark:text-white">Til</label>
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                className="w-full h-10 px-3 rounded-xl border dark:bg-[#1f303e] dark:text-white dark:border-white/20"
              >
                <option value="uz">O&apos;zbekcha</option>
                <option value="ru">Русский</option>
                <option value="en">English</option>
              </select>
            </div>
            <div>
              <label className="text-sm dark:text-white">Mavzu</label>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value as Theme)}
                className="w-full h-10 px-3 rounded-xl border dark:bg-[#1f303e] dark:text-white dark:border-white/20"
              >
                <option value="light">Yorug&apos;</option>
                <option value="dark">Qorong&apos;i</option>
                <option value="system">Tizim</option>
              </select>
            </div>
            <div>
              <label className="text-sm dark:text-white">Hudud</label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border dark:bg-[#1f303e] dark:text-white dark:border-white/20"
              >
                {REGIONS.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm dark:text-white">Faol rol (demo)</label>
              <select
                value={activeRole}
                onChange={(e) => setRole(e.target.value as Role)}
                className="w-full h-10 px-3 rounded-xl border dark:bg-[#1f303e] dark:text-white dark:border-white/20"
              >
                <option value="customer">Mijoz</option>
                <option value="professional">Usta</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
