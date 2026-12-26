"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { CATEGORIES, REGIONS } from "@/db/seed";
import { useAppStore } from "@/store/appStore";
import { t } from "@/i18n/translations";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";

export default function NewRequestPage() {
  const router = useRouter();
  const { lang } = useAppStore();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    category_id: 1,
    description: "",
    region: "Toshkent shahri",
    district: "",
    budget_min: "",
    budget_max: "",
    preferred_date: "",
  });

  const next = () => setStep((s) => Math.min(3, s + 1));
  const prev = () => setStep((s) => Math.max(1, s - 1));

  const submit = async () => {
    setError(null);
    setLoading(true);
    try {
      const payload = {
        category_id: Number(form.category_id),
        description: form.description,
        region: form.region,
        district: form.district || null,
        budget_min: form.budget_min ? Number(form.budget_min) : null,
        budget_max: form.budget_max ? Number(form.budget_max) : null,
        preferred_date: form.preferred_date || null,
      };
      const req = await api.createRequest(payload);
      router.push(`/requests/${req.id}`);
    } catch (e: any) {
      if (e.message.includes("401")) {
        setError("Avval tizimga kiring: /login");
      } else {
        setError(e.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-2">
          {t(lang, "postRequest")}
        </h1>
        <p className="text-sm text-craft-navy/60 dark:text-white/60 mb-6">
          So&apos;rov backendga saqlanadi. Avval <a href="/login" className="text-craft-green underline">tizimga kiring</a>.
        </p>

        <div className="flex gap-2 mb-6">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className={`flex-1 h-1 rounded-full ${
                n <= step ? "bg-craft-yellow" : "bg-craft-navy/10 dark:bg-white/10"
              }`}
            />
          ))}
        </div>

        <Card>
          <CardContent className="pt-6 space-y-4">
            {step === 1 && (
              <>
                <label className="text-sm font-medium dark:text-white">Kategoriya</label>
                <select
                  value={form.category_id}
                  onChange={(e) => setForm({ ...form, category_id: Number(e.target.value) })}
                  className="w-full h-10 px-3 rounded-xl border dark:bg-[#1f303e] dark:text-white dark:border-white/20"
                >
                  {CATEGORIES.map((c, i) => (
                    <option key={c.id} value={i + 1}>
                      {c.name[lang]}
                    </option>
                  ))}
                </select>

                <label className="text-sm font-medium dark:text-white">Tavsif</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={4}
                  className="w-full px-3 py-2 rounded-xl border dark:bg-[#1f303e] dark:text-white dark:border-white/20"
                  placeholder="Qanday ish kerakligini yozing..."
                />
              </>
            )}

            {step === 2 && (
              <>
                <label className="text-sm font-medium dark:text-white">Hudud</label>
                <select
                  value={form.region}
                  onChange={(e) => setForm({ ...form, region: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border dark:bg-[#1f303e] dark:text-white dark:border-white/20"
                >
                  {REGIONS.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>

                <label className="text-sm font-medium dark:text-white">Tuman / shahar</label>
                <Input
                  value={form.district}
                  onChange={(e) => setForm({ ...form, district: e.target.value })}
                  placeholder="Masalan: Chilonzor"
                />

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium dark:text-white">Budjet (dan)</label>
                    <Input
                      type="number"
                      value={form.budget_min}
                      onChange={(e) => setForm({ ...form, budget_min: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium dark:text-white">Budjet (gacha)</label>
                    <Input
                      type="number"
                      value={form.budget_max}
                      onChange={(e) => setForm({ ...form, budget_max: e.target.value })}
                    />
                  </div>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <label className="text-sm font-medium dark:text-white">Kutilayotgan sana</label>
                <Input
                  type="date"
                  value={form.preferred_date}
                  onChange={(e) => setForm({ ...form, preferred_date: e.target.value })}
                />
                <div className="p-3 rounded-xl bg-craft-canvas dark:bg-[#17242E] text-sm dark:text-white/80">
                  <b>Ko&apos;rib chiqish:</b>
                  <div>Kategoriya: {CATEGORIES[form.category_id - 1]?.name[lang]}</div>
                  <div>Hudud: {form.region} {form.district}</div>
                  <div>Tavsif: {form.description.slice(0, 80)}...</div>
                </div>
              </>
            )}

            {error && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-sm">
                {error}
              </div>
            )}

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={prev} disabled={step === 1}>
                Orqaga
              </Button>
              {step < 3 ? (
                <Button onClick={next} disabled={step === 1 && (!form.category_id || !form.description)}>
                  Keyingi
                </Button>
              ) : (
                <Button onClick={submit} disabled={loading}>
                  {loading ? "Yuborilmoqda..." : "Yuborish"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
