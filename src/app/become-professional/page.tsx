"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { db, Professional } from "@/db";
import { CATEGORIES, REGIONS } from "@/db/seed";
import { useAppStore } from "@/store/appStore";
import { t } from "@/i18n/translations";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function BecomeProPage() {
  const router = useRouter();
  const { lang } = useAppStore();
  const [form, setForm] = useState({
    name: "",
    title: "",
    categoryId: "c1",
    experience: "1",
    startingPrice: "50000",
    region: "Toshkent shahri",
    bio: "",
  });

  const submit = async () => {
    if (!form.name || !form.title) return;
    const p: Professional = {
      id: "p_" + Date.now(),
      name: form.name,
      title: form.title,
      bio: form.bio || "Tajribali usta",
      categoryId: form.categoryId,
      specializations: [form.title],
      experience: Number(form.experience),
      languages: ["uz"],
      regions: [form.region],
      location: { lat: 41.3111, lng: 69.2797, label: form.region },
      radiusKm: 25,
      pricingModel: "starting",
      startingPrice: Number(form.startingPrice),
      currency: "UZS",
      rating: 0,
      reviewCount: 0,
      status: "published",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    await db.professionals.add(p);
    router.push(`/professionals/${p.id}`);
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-2">
          {t(lang, "becomePro")}
        </h1>
        <p className="text-sm text-craft-navy/60 dark:text-white/60 mb-6">
          Demo ro'yxatdan o'tish — hech qanday maxfiy ma'lumot so'ralmaydi.
        </p>
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div>
              <label className="text-sm dark:text-white">Ism Familiya</label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="text-sm dark:text-white">Mutaxassislik nomi</label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Masalan: Santexnik" />
            </div>
            <div>
              <label className="text-sm dark:text-white">Kategoriya</label>
              <select
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border dark:bg-[#1f303e] dark:text-white dark:border-white/20"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.name[lang]}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm dark:text-white">Tajriba (yil)</label>
                <Input type="number" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} />
              </div>
              <div>
                <label className="text-sm dark:text-white">Boshlang'ich narx</label>
                <Input type="number" value={form.startingPrice} onChange={(e) => setForm({ ...form, startingPrice: e.target.value })} />
              </div>
            </div>
            <div>
              <label className="text-sm dark:text-white">Hudud</label>
              <select
                value={form.region}
                onChange={(e) => setForm({ ...form, region: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border dark:bg-[#1f303e] dark:text-white dark:border-white/20"
              >
                {REGIONS.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm dark:text-white">Bio</label>
              <textarea
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 rounded-xl border dark:bg-[#1f303e] dark:text-white dark:border-white/20"
              />
            </div>
            <Button onClick={submit} className="w-full">Ro'yxatdan o'tish</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
