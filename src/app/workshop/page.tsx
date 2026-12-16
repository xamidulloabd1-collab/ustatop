"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { db, ServiceRequest, Quotation, Order } from "@/db";
import { CATEGORIES } from "@/db/seed";
import { useAppStore } from "@/store/appStore";
import { Card } from "@/components/ui/card";

export default function WorkshopHome() {
  const { lang } = useAppStore();
  const [reqs, setReqs] = useState<ServiceRequest[]>([]);
  const [quotes, setQuotes] = useState<Quotation[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => {
    db.requests.toArray().then(setReqs);
    db.quotations.toArray().then(setQuotes);
    db.orders.toArray().then(setOrders);
  }, []);
  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-6">
          Ustaxona
        </h1>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="p-5"><div className="text-sm text-craft-navy/60 dark:text-white/60">So'rovlar</div><div className="font-heading text-3xl font-bold dark:text-white">{reqs.length}</div></Card>
          <Card className="p-5"><div className="text-sm text-craft-navy/60 dark:text-white/60">Takliflar</div><div className="font-heading text-3xl font-bold dark:text-white">{quotes.length}</div></Card>
          <Card className="p-5"><div className="text-sm text-craft-navy/60 dark:text-white/60">Buyurtmalar</div><div className="font-heading text-3xl font-bold dark:text-white">{orders.length}</div></Card>
        </div>

        <h2 className="font-heading font-semibold dark:text-white mb-3">So'rovlar qutisi</h2>
        <div className="space-y-3">
          {reqs.map((r) => {
            const cat = CATEGORIES.find((c) => c.id === r.categoryId);
            return (
              <Card key={r.id} className="p-4">
                <div className="flex justify-between">
                  <div>
                    <div className="font-medium dark:text-white">{cat?.name[lang]}</div>
                    <div className="text-sm text-craft-navy/70 dark:text-white/70 line-clamp-1">{r.description}</div>
                    <div className="text-xs text-craft-navy/50 dark:text-white/50">{r.region} {r.district}</div>
                  </div>
                  <Link href={`/workshop/quotes?req=${r.id}`} className="text-craft-green text-sm font-medium self-center">
                    Taklif yuborish →
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
