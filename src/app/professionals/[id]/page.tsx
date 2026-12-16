"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { db, Professional } from "@/db";
import { useAppStore } from "@/store/appStore";
import { t } from "@/i18n/translations";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Languages, Clock, Heart, Scale, MessageSquare, Briefcase } from "lucide-react";

export default function ProProfile() {
  const params = useParams();
  const id = params.id as string;
  const { lang, favorites, toggleFavorite, compareList, toggleCompare } = useAppStore();
  const [p, setP] = useState<Professional | null>(null);

  useEffect(() => {
    db.professionals.get(id).then((x) => setP(x || null));
  }, [id]);

  if (!p) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="p-10 text-center text-craft-navy dark:text-white">Yuklanmoqda...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-5xl mx-auto px-4 py-10">
        <Card className="overflow-hidden">
          <div className="h-40 bg-gradient-to-br from-craft-navy to-craft-green relative">
            <div className="absolute -bottom-10 left-6 w-24 h-24 rounded-2xl bg-craft-yellow grid place-items-center font-heading font-bold text-3xl text-craft-navy ring-4 ring-white dark:ring-[#1f303e]">
              {p.name[0]}
            </div>
          </div>
          <CardContent className="pt-14">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex-1">
                <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white">
                  {p.name}
                </h1>
                {p.businessName && (
                  <p className="text-sm text-craft-green font-medium">{p.businessName}</p>
                )}
                <p className="text-craft-navy/70 dark:text-white/70 mt-1">{p.title}</p>

                <div className="flex flex-wrap items-center gap-4 mt-4 text-sm">
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-craft-yellow text-craft-yellow" />
                    <b className="dark:text-white">{p.rating}</b>
                    <span className="text-craft-navy/50 dark:text-white/50">
                      ({p.reviewCount} sharh)
                    </span>
                  </span>
                  <span className="flex items-center gap-1 text-craft-navy/70 dark:text-white/70">
                    <Briefcase className="w-4 h-4" /> {p.experience} yil tajriba
                  </span>
                  <span className="flex items-center gap-1 text-craft-navy/70 dark:text-white/70">
                    <MapPin className="w-4 h-4" /> {p.regions.join(", ")}
                  </span>
                  <span className="flex items-center gap-1 text-craft-navy/70 dark:text-white/70">
                    <Languages className="w-4 h-4" /> {p.languages.join(", ").toUpperCase()}
                  </span>
                </div>

                <p className="mt-4 text-craft-navy/80 dark:text-white/80">{p.bio}</p>
              </div>

              <div className="flex md:flex-col gap-2">
                <Link href={`/requests/new?pro=${p.id}`}>
                  <Button className="w-full">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    {t(lang, "postRequest")}
                  </Button>
                </Link>
                <Button variant="outline" onClick={() => toggleFavorite(p.id)}>
                  <Heart
                    className={`w-4 h-4 mr-2 ${
                      favorites.includes(p.id) ? "fill-red-500 text-red-500" : ""
                    }`}
                  />
                  {t(lang, "favorites")}
                </Button>
                <Button variant="outline" onClick={() => toggleCompare(p.id)}>
                  <Scale className={`w-4 h-4 mr-2 ${compareList.includes(p.id) ? "text-craft-yellow" : ""}`} />
                  {t(lang, "compare")}
                </Button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mt-8">
              <div className="p-4 rounded-xl bg-craft-canvas dark:bg-[#17242E]">
                <div className="text-xs text-craft-navy/60 dark:text-white/60">Boshlang'ich narx</div>
                <div className="font-heading font-bold text-craft-navy dark:text-craft-yellow text-lg">
                  {p.startingPrice.toLocaleString()} so'm
                </div>
                <div className="text-xs text-craft-navy/60 dark:text-white/60 mt-1">
                  {p.pricingModel === "hourly" ? "soatiga" : p.pricingModel === "per_sqm" ? "m² uchun" : "dan"}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-craft-canvas dark:bg-[#17242E]">
                <div className="text-xs text-craft-navy/60 dark:text-white/60">Xizmat radiusi</div>
                <div className="font-heading font-bold text-craft-navy dark:text-white text-lg">
                  {p.radiusKm} km
                </div>
              </div>
              <div className="p-4 rounded-xl bg-craft-canvas dark:bg-[#17242E]">
                <div className="text-xs text-craft-navy/60 dark:text-white/60">Ish vaqti</div>
                <div className="font-heading font-bold text-craft-navy dark:text-white text-lg flex items-center gap-1">
                  <Clock className="w-4 h-4" /> 09:00–18:00
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="font-heading font-semibold text-craft-navy dark:text-white mb-3">
                Mutaxassisliklar
              </h2>
              <div className="flex flex-wrap gap-2">
                {p.specializations.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 rounded-full bg-craft-yellow/20 text-craft-navy dark:text-craft-yellow text-sm"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-craft-yellow/10 text-sm text-craft-navy dark:text-white/80">
              ⚠️ {t(lang, "demoLabel")} — bu profil demo ma'lumot asosida ko'rsatilgan.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
