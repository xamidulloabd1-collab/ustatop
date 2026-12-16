"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Header } from "@/components/layout/header";
import { db, Order } from "@/db";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const FLOW = ["requested", "confirmed", "scheduled", "in_progress", "completed"];

export default function OrderDetail() {
  const params = useParams();
  const id = params.id as string;
  const [o, setO] = useState<Order | null>(null);

  useEffect(() => {
    db.orders.get(id).then((x) => setO(x || null));
  }, [id]);

  if (!o) return <div className="p-10">Yuklanmoqda...</div>;

  const advance = async () => {
    const idx = FLOW.indexOf(o.status);
    if (idx < FLOW.length - 1) {
      const next = FLOW[idx + 1] as Order["status"];
      await db.orders.update(o.id, {
        status: next,
        completedAt: next === "completed" ? Date.now() : o.completedAt,
      });
      setO({ ...o, status: next });
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-2">
          Buyurtma #{o.id.slice(-6)}
        </h1>
        <div className="text-sm text-craft-navy/60 dark:text-white/60 mb-6">
          Holat: {o.status}
        </div>

        <Card>
          <CardContent className="pt-6 space-y-3">
            <div className="flex justify-between">
              <span className="text-craft-navy/70 dark:text-white/70">Summa</span>
              <b className="text-craft-navy dark:text-craft-yellow">
                {o.amount.toLocaleString()} so'm
              </b>
            </div>
            <div className="flex justify-between">
              <span className="text-craft-navy/70 dark:text-white/70">Usta</span>
              <b className="dark:text-white">{o.professionalId}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-craft-navy/70 dark:text-white/70">Sana</span>
              <b className="dark:text-white">
                {new Date(o.scheduledAt).toLocaleString("uz-UZ")}
              </b>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-2 mt-6">
          {FLOW.map((s) => (
            <div
              key={s}
              className={`flex-1 h-1 rounded-full ${
                FLOW.indexOf(s) <= FLOW.indexOf(o.status)
                  ? "bg-craft-yellow"
                  : "bg-craft-navy/10 dark:bg-white/10"
              }`}
            />
          ))}
        </div>

        <div className="mt-6">
          {o.status !== "completed" && o.status !== "cancelled" && (
            <Button onClick={advance}>Keyingi bosqich</Button>
          )}
          {o.status === "completed" && (
            <div className="p-4 rounded-xl bg-craft-green/10 text-craft-green text-sm">
              ✅ Buyurtma yakunlandi.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
