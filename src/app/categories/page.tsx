"use client";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { CATEGORIES } from "@/db/seed";
import { useAppStore } from "@/store/appStore";
import { t } from "@/i18n/translations";
import { Card } from "@/components/ui/card";
import { CategoryIcon } from "@/components/brand/icon";

export default function CategoriesPage() {
  const { lang } = useAppStore();
  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="font-heading text-3xl font-bold text-craft-navy dark:text-white mb-8">
          {t(lang, "categories")}
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link key={cat.id} href={`/categories/${cat.slug}`}>
              <Card className="p-5 card-hover cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-craft-yellow/20 grid place-items-center mb-3">
                  <CategoryIcon name={cat.icon} size={24} className="text-craft-navy dark:text-craft-yellow" />
                </div>
                <div className="font-medium text-craft-navy dark:text-white">{cat.name[lang]}</div>
                <div className="text-xs text-craft-navy/60 dark:text-white/60 mt-1">{cat.description[lang]}</div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
