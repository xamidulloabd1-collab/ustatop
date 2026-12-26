"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { CATEGORIES } from "@/db/seed";
import { db, Professional } from "@/db";
import { useAppStore } from "@/store/appStore";
import { Card } from "@/components/ui/card";
import { Star, MapPin, Heart } from "lucide-react";

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { favorites, toggleFavorite } = useAppStore();
  const cat = CATEGORIES.find((c) => c.slug === slug);
  const [pros, setPros] = useState<Professional[]>([]);

  useEffect(() => {
    if (!cat) return;
    db.professionals
      .where("categoryId")
      .equals(cat.id)
      .toArray()
      .then(setPros);
  }, [cat]);

  if (!cat) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="p-10 text-center">Kategoriya topilmadi</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <Link href="/categories" className="text-sm text-craft-green">
          ← Barcha kategoriyalar
        </Link>
        <h1 className="font-heading text-3xl font-bold text-craft-navy dark:text-white mt-4">
          {cat.name.uz}
        </h1>
        <p className="text-craft-navy/70 dark:text-white/70 mt-2">{cat.description.uz}</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {pros.length === 0 && (
            <div className="col-span-full p-10 text-center text-craft-navy/60 dark:text-white/60">
              Bu kategoriyada hozircha ustalar yo'q. Demo ma'lumot.
            </div>
          )}
          {pros.map((p) => (
            <Card key={p.id} className="p-6 relative group">
              <button
                onClick={() => toggleFavorite(p.id)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-white/80 dark:bg-black/40"
              >
                <Heart
                  className={`w-4 h-4 ${
                    favorites.includes(p.id) ? "fill-red-500 text-red-500" : "text-craft-navy"
                  }`}
                />
              </button>
              <Link href={`/professionals/${p.id}`}>
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-craft-navy text-craft-yellow grid place-items-center font-heading font-bold text-lg">
                    {p.name[0]}
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-craft-navy dark:text-white">
                      {p.name}
                    </h3>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 fill-craft-yellow text-craft-yellow" />
                      <span className="text-sm dark:text-white">{p.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t dark:border-white/10">
                  <span className="text-xs flex items-center gap-1 text-craft-navy/60 dark:text-white/60">
                    <MapPin className="w-3 h-3" /> {p.regions[0]}
                  </span>
                  <span className="font-heading font-bold text-sm text-craft-navy dark:text-craft-yellow">
                    {p.startingPrice.toLocaleString()} so'm
                  </span>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
