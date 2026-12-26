"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Header } from "@/components/layout/header";
import { db, ServiceRequest, Quotation } from "@/db";
import { CATEGORIES } from "@/db/seed";
import { useAppStore } from "@/store/appStore";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function RequestDetail() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { lang } = useAppStore();
  const [r, setR] = useState<ServiceRequest | null>(null);
  const [quotes, setQuotes] = useState<Quotation[]>([]);

  useEffect(() => {
    db.requests.get(id).then((x) => setR(x || null));
    db.quotations.where("requestId").equals(id).toArray().then(setQuotes);
  }, [id]);

  if (!r) return <div className="p-10">Yuklanmoqda...</div>;
  const cat = CATEGORIES.find((c) => c.id === r.categoryId);

  const acceptQuote = async (q: Quotation) => {
    await db.transaction("rw", db.quotations, db.orders, db.requests, async () => {
      await db.quotations.update(q.id, { status: "accepted" });
      const orderId = "ord_" + Date.now();
      await db.orders.add({
        id: orderId,
        requestId: r.id,
        quoteId: q.id,
        customerId: r.customerId,
        professionalId: q.professionalId,
        amount: q.total,
        currency: q.currency,
        scheduledAt: Date.now() + 86400000,
        status: "confirmed",
        createdAt: Date.now(),
      });
      await db.requests.update(r.id, { status: "ordered", updatedAt: Date.now() });
      router.push(`/orders/${orderId}`);
    });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-2">
          {cat?.name[lang]}
        </h1>
        <div className="text-sm text-craft-navy/60 dark:text-white/60 mb-6">
          {r.region} {r.district} · Status: {r.status}
        </div>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="text-sm text-craft-navy/70 dark:text-white/70 mb-2">Tavsif</div>
            <div className="dark:text-white">{r.description}</div>
          </CardContent>
        </Card>

        <h2 className="font-heading font-semibold text-craft-navy dark:text-white mb-3">
          Takliflar ({quotes.length})
        </h2>
        {quotes.length === 0 && (
          <div className="p-6 rounded-xl bg-craft-canvas dark:bg-[#17242E] text-sm text-craft-navy/60 dark:text-white/60">
            Hozircha takliflar yo'q. Ustaxona bo'limidan taklif yuboring.
          </div>
        )}
        <div className="space-y-3">
          {quotes.map((q) => (
            <Card key={q.id} className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-medium dark:text-white">Usta: {q.professionalId}</div>
                  <div className="text-sm text-craft-navy/70 dark:text-white/70">
                    {q.items.map((it) => it.description).join(", ")}
                  </div>
                  <div className="text-xs text-craft-navy/50 dark:text-white/50 mt-1">
                    Muddat: {q.duration} kun · Status: {q.status}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-heading font-bold text-craft-navy dark:text-craft-yellow">
                    {q.total.toLocaleString()} so'm
                  </div>
                  {q.status === "submitted" && r.status !== "ordered" && (
                    <Button size="sm" className="mt-2" onClick={() => acceptQuote(q)}>
                      Qabul qilish
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
