"use client";
import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/header";
import { useAppStore } from "@/store/appStore";
import { t } from "@/i18n/translations";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Star, Heart, Scale } from "lucide-react";
import { api, ApiProfessional } from "@/lib/api";

function ProfessionalsList() {
  const sp = useSearchParams();
  const { lang, favorites, toggleFavorite, compareList, toggleCompare } = useAppStore();
  const [pros, setPros] = useState<ApiProfessional[]>([]);
  const [q, setQ] = useState(sp.get("q") || "");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    api
      .professionals({ q: q || undefined })
      .then(setPros)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [q]);

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-craft-navy/50" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t(lang, "searchPlaceholder")}
              className="pl-10 h-11"
            />
          </div>
        </div>

        {loading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-52 rounded-2xl skeleton" />
            ))}
          </div>
        )}

        {error && (
          <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-sm">
            Backendga ulanib bo&apos;lmadi: {error}
          </div>
        )}

        {!loading && !error && pros.length === 0 && (
          <div className="text-center py-10 text-craft-navy/60 dark:text-white/60">
            Ustalar topilmadi.
          </div>
        )}

        {!loading && !error && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pros.map((p) => (
              <Card key={p.id} className="p-6 relative group card-hover">
                <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition">
                  <button
                    onClick={() => toggleFavorite(String(p.id))}
                    className="p-2 rounded-lg bg-white/80 dark:bg-black/40"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        favorites.includes(String(p.id)) ? "fill-red-500 text-red-500" : "text-craft-navy"
                      }`}
                    />
                  </button>
                  <button
                    onClick={() => toggleCompare(String(p.id))}
                    className="p-2 rounded-lg bg-white/80 dark:bg-black/40"
                  >
                    <Scale
                      className={`w-4 h-4 ${
                        compareList.includes(String(p.id)) ? "text-craft-yellow" : "text-craft-navy"
                      }`}
                    />
                  </button>
                </div>
                <Link href={`/professionals/${p.id}`}>
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-craft-navy text-craft-yellow grid place-items-center font-heading font-bold text-xl">
                      {p.display_name[0]}
                    </div>
                    <div className="flex-1 pr-16">
                      <h3 className="font-heading font-semibold text-craft-navy dark:text-white">
                        {p.display_name}
                      </h3>
                      <p className="text-sm text-craft-navy/60 dark:text-white/60">{p.title}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-4 h-4 fill-craft-yellow text-craft-yellow" />
                        <span className="text-sm font-medium dark:text-white">{p.rating}</span>
                        <span className="text-xs text-craft-navy/50 dark:text-white/50">
                          ({p.review_count})
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-craft-navy/70 dark:text-white/70 mt-4 line-clamp-2">
                    {p.bio}
                  </p>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t dark:border-white/10">
                    <div className="text-xs text-craft-navy/60 dark:text-white/60 flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {p.regions[0] || "—"}
                    </div>
                    <div className="font-heading font-bold text-craft-navy dark:text-craft-yellow text-sm">
                      {p.starting_price.toLocaleString()} so&apos;m
                    </div>
                  </div>
                </Link>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="p-10">Loading...</div>}>
      <ProfessionalsList />
    </Suspense>
  );
}
