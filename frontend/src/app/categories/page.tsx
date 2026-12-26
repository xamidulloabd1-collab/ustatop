"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { useAppStore } from "@/store/appStore";
import { t } from "@/i18n/translations";
import { Card } from "@/components/ui/card";
import { CategoryIcon } from "@/components/brand/icon";
import { api, ApiCategory } from "@/lib/api";

export default function CategoriesPage() {
  const { lang } = useAppStore();
  const [cats, setCats] = useState<ApiCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.categories()
      .then(setCats)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const name = (c: ApiCategory) =>
    lang === "ru" ? c.name_ru : lang === "en" ? c.name_en : c.name_uz;
  const desc = (c: ApiCategory) =>
    lang === "ru" ? c.description_ru : lang === "en" ? c.description_en : c.description_uz;

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="font-heading text-3xl font-bold text-craft-navy dark:text-white mb-8">
          {t(lang, "categories")}
        </h1>

        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-32 rounded-2xl skeleton" />
            ))}
          </div>
        )}

        {error && (
          <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-sm">
            Backendga ulanib bo&apos;lmadi: {error}
            <br />
            Backend ishlayotganini tekshiring: <code>http://localhost:8000/docs</code>
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {cats.map((cat) => (
              <Link key={cat.id} href={`/categories/${cat.slug}`}>
                <Card className="p-5 card-hover cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-craft-yellow/20 grid place-items-center mb-3">
                    <CategoryIcon name={cat.icon} size={24} className="text-craft-navy dark:text-craft-yellow" />
                  </div>
                  <div className="font-medium text-craft-navy dark:text-white">{name(cat)}</div>
                  <div className="text-xs text-craft-navy/60 dark:text-white/60 mt-1">{desc(cat)}</div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
