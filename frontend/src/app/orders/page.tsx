"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { db, Order } from "@/db";
import { useAppStore } from "@/store/appStore";
import { t } from "@/i18n/translations";
import { Card } from "@/components/ui/card";

export default function OrdersPage() {
  const { lang } = useAppStore();
  const [list, setList] = useState<Order[]>([]);
  useEffect(() => {
    db.orders.orderBy("createdAt").reverse().toArray().then(setList);
  }, []);
  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-6">
          {t(lang, "orders")}
        </h1>
        {list.length === 0 && (
          <div className="p-10 text-center text-craft-navy/60 dark:text-white/60">Buyurtmalar yo'q.</div>
        )}
        <div className="space-y-3">
          {list.map((o) => (
            <Link key={o.id} href={`/orders/${o.id}`}>
              <Card className="p-4 cursor-pointer hover:shadow-md">
                <div className="flex justify-between">
                  <div>
                    <div className="font-medium dark:text-white">Buyurtma #{o.id.slice(-6)}</div>
                    <div className="text-xs text-craft-navy/50 dark:text-white/50">{o.status}</div>
                  </div>
                  <div className="font-heading font-bold text-craft-navy dark:text-craft-yellow">
                    {o.amount.toLocaleString()} so'm
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
