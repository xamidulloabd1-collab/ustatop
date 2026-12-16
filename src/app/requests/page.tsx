"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { db, ServiceRequest } from "@/db";
import { CATEGORIES } from "@/db/seed";
import { useAppStore } from "@/store/appStore";
import { t } from "@/i18n/translations";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function RequestsPage() {
  const { lang } = useAppStore();
  const [list, setList] = useState<ServiceRequest[]>([]);

  useEffect(() => {
    db.requests.orderBy("createdAt").reverse().toArray().then(setList);
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="flex justify-between items-center mb-6">
          <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white">
            {t(lang, "requests")}
          </h1>
          <Link href="/requests/new">
            <Button>{t(lang, "postRequest")}</Button>
          </Link>
        </div>
        {list.length === 0 && (
          <div className="p-10 text-center text-craft-navy/60 dark:text-white/60">
            Hozircha so'rovlar yo'q.
          </div>
        )}
        <div className="space-y-3">
          {list.map((r) => {
            const cat = CATEGORIES.find((c) => c.id === r.categoryId);
            return (
              <Link key={r.id} href={`/requests/${r.id}`}>
                <Card className="p-4 hover:shadow-md cursor-pointer">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium text-craft-navy dark:text-white">
                        {cat?.name[lang] || "Kategoriya"}
                      </div>
                      <div className="text-sm text-craft-navy/70 dark:text-white/70 line-clamp-1">
                        {r.description}
                      </div>
                      <div className="text-xs text-craft-navy/50 dark:text-white/50 mt-1">
                        {r.region} {r.district}
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full bg-craft-yellow/20 text-craft-navy dark:text-craft-yellow">
                      {r.status}
                    </span>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
