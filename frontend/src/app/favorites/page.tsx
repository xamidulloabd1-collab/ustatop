"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { db, Professional } from "@/db";
import { useAppStore } from "@/store/appStore";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

export default function FavoritesPage() {
  const { favorites } = useAppStore();
  const [pros, setPros] = useState<Professional[]>([]);
  useEffect(() => {
    db.professionals.toArray().then((all) => setPros(all.filter((p) => favorites.includes(p.id))));
  }, [favorites]);
  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-6">
          Saralangan ustalar
        </h1>
        {pros.length === 0 && (
          <div className="p-10 text-center text-craft-navy/60 dark:text-white/60">
            Hozircha saralanganlar yo'q.
          </div>
        )}
        <div className="grid md:grid-cols-3 gap-4">
          {pros.map((p) => (
            <Link key={p.id} href={`/professionals/${p.id}`}>
              <Card className="p-5">
                <div className="font-medium dark:text-white">{p.name}</div>
                <div className="text-sm text-craft-navy/60 dark:text-white/60">{p.title}</div>
                <div className="flex items-center gap-1 mt-2">
                  <Star className="w-4 h-4 fill-craft-yellow text-craft-yellow" />
                  <span className="text-sm dark:text-white">{p.rating}</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
