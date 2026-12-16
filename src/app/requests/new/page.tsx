"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { db, ServiceRequest } from "@/db";
import { CATEGORIES, REGIONS } from "@/db/seed";
import { useAppStore } from "@/store/appStore";
import { t } from "@/i18n/translations";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function NewRequestPage() {
  const router = useRouter();
  const { lang } = useAppStore();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    categoryId: "",
    description: "",
    region: "Toshkent shahri",
    district: "",
    budgetMin: "",
    budgetMax: "",
    preferredDate: "",
  });

  const next = () => setStep((s) => Math.min(3, s + 1));
  const prev = () => setStep((s) => Math.max(1, s - 1));

  const submit = async () => {
    const id = "req_" + Date.now();
    const req: ServiceRequest = {
      id,
      customerId: "local_customer",
      categoryId: form.categoryId,
      description: form.description,
      region: form.region,
      district: form.district,
      budgetMin: form.budgetMin ? Number(form.budgetMin) : undefined,
      budgetMax: form.budgetMax ? Number(form.budgetMax) : undefined,
      preferredDate: form.preferredDate || undefined,
      status: "submitted",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    await db.requests.add(req);
    router.push(`/requests/${id}`);
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-2">
          {t(lang, "postRequest")}
        </h1>
        <p className="text-sm text-craft-navy/60 dark:text-white/60 mb-6">
          {t(lang, "demoLabel")} — so'rov lokal saqlanadi.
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
                  value={form.categoryId}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border dark:bg-[#1f303e] dark:text-white dark:border-white/20"
                >
                  <option value="">Tanlang...</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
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
                      value={form.budgetMin}
                      onChange={(e) => setForm({ ...form, budgetMin: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium dark:text-white">Budjet (gacha)</label>
                    <Input
                      type="number"
                      value={form.budgetMax}
                      onChange={(e) => setForm({ ...form, budgetMax: e.target.value })}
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
                  value={form.preferredDate}
                  onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                />
                <div className="p-3 rounded-xl bg-craft-canvas dark:bg-[#17242E] text-sm dark:text-white/80">
                  <b>Ko'rib chiqish:</b>
                  <div>Kategoriya: {CATEGORIES.find((c) => c.id === form.categoryId)?.name[lang] || "-"}</div>
                  <div>Hudud: {form.region} {form.district}</div>
                  <div>Tavsif: {form.description.slice(0, 80)}...</div>
                </div>
              </>
            )}

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={prev} disabled={step === 1}>
                Orqaga
              </Button>
              {step < 3 ? (
                <Button onClick={next} disabled={step === 1 && (!form.categoryId || !form.description)}>
                  Keyingi
                </Button>
              ) : (
                <Button onClick={submit}>Yuborish</Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
