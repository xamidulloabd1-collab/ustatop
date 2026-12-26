"use client";
import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { db, Quotation, Order, Review } from "@/db";
import { Card, CardContent } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export default function InsightsPage() {
  const [stats, setStats] = useState({ quotes: 0, accepted: 0, orders: 0, completed: 0, rating: 0, reviews: 0 });
  const [chart, setChart] = useState<{ name: string; value: number }[]>([]);

  useEffect(() => {
    (async () => {
      const q = await db.quotations.toArray();
      const o = await db.orders.toArray();
      const r = await db.reviews.toArray();
      const accepted = q.filter((x) => x.status === "accepted").length;
      const completed = o.filter((x) => x.status === "completed").length;
      const avg = r.length ? r.reduce((s, x) => s + x.rating, 0) / r.length : 0;
      setStats({ quotes: q.length, accepted, orders: o.length, completed, rating: Number(avg.toFixed(1)), reviews: r.length });
      setChart([
        { name: "Takliflar", value: q.length },
        { name: "Qabul", value: accepted },
        { name: "Buyurtma", value: o.length },
        { name: "Yakun", value: completed },
      ]);
    })();
  }, []);

  const acceptRate = stats.quotes ? ((stats.accepted / stats.quotes) * 100).toFixed(1) : "0";
  const completeRate = stats.orders ? ((stats.completed / stats.orders) * 100).toFixed(1) : "0";

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-6">Biznes analitika</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-5"><div className="text-xs text-craft-navy/60 dark:text-white/60">Takliflar</div><div className="font-heading text-2xl font-bold dark:text-white">{stats.quotes}</div></Card>
          <Card className="p-5"><div className="text-xs text-craft-navy/60 dark:text-white/60">Qabul darajasi</div><div className="font-heading text-2xl font-bold text-craft-green">{acceptRate}%</div></Card>
          <Card className="p-5"><div className="text-xs text-craft-navy/60 dark:text-white/60">Yakun darajasi</div><div className="font-heading text-2xl font-bold text-craft-green">{completeRate}%</div></Card>
          <Card className="p-5"><div className="text-xs text-craft-navy/60 dark:text-white/60">O'rtacha reyting</div><div className="font-heading text-2xl font-bold text-craft-yellow">{stats.rating} ⭐</div></Card>
        </div>
        <Card className="p-6">
          <h2 className="font-heading font-semibold dark:text-white mb-4">Faoliyat</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chart}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#F4B942" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
