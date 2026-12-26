"use client";
import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { db, Review } from "@/db";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ManagementPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  useEffect(() => { db.reviews.toArray().then(setReviews); }, []);
  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-6">Boshqaruv</h1>
        <Card className="p-6">
          <h2 className="font-heading font-semibold dark:text-white mb-4">Sharh moderatsiyasi</h2>
          {reviews.length === 0 && <div className="text-sm text-craft-navy/50 dark:text-white/50">Sharhlar yo'q</div>}
          <div className="space-y-2">
            {reviews.map((r) => (
              <div key={r.id} className="p-3 rounded-xl border dark:border-white/10 flex justify-between">
                <div>
                  <div className="text-sm font-medium dark:text-white">{r.professionalId} — {r.rating}⭐</div>
                  <div className="text-sm text-craft-navy/70 dark:text-white/70">{r.text}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
