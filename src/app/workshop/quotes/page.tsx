"use client";
import { useState, Suspense, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/header";
import { db, Quotation } from "@/db";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { exportQuotePDF } from "@/lib/pdf";
import Link from "next/link";

function now() {
  return Date.now();
}

function QuoteBuilder() {
  const sp = useSearchParams();
  const reqId = sp.get("req") || "";
  const [items, setItems] = useState([{ description: "Ish haqi", qty: 1, unitPrice: 100000 }]);
  const [duration, setDuration] = useState("7");
  const [saved, setSaved] = useState<Quotation | null>(null);
  const subtotal = items.reduce((s, i) => s + i.qty * i.unitPrice, 0);

  const submit = useCallback(async () => {
    if (!reqId) return;
    const ts = now();
    const q: Quotation = {
      id: "q_" + ts,
      requestId: reqId,
      professionalId: "p1",
      items,
      subtotal,
      discount: 0,
      tax: 0,
      total: subtotal,
      currency: "UZS",
      duration: Number(duration),
      proposedDate: new Date(ts + 86400000).toISOString(),
      validUntil: new Date(ts + 7 * 86400000).toISOString(),
      terms: "Standart shartlar",
      status: "submitted",
      createdAt: ts,
    };
    await db.quotations.add(q);
    setSaved(q);
  }, [reqId, items, subtotal, duration]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-2">
        Taklif yaratish
      </h1>
      <p className="text-sm text-craft-navy/60 dark:text-white/60 mb-6">
        So&apos;rov: {reqId || "—"}
      </p>
      <Card>
        <CardContent className="pt-6 space-y-4">
          {items.map((it, i) => (
            <div key={i} className="grid grid-cols-12 gap-2">
              <Input
                className="col-span-6"
                value={it.description}
                onChange={(e) => {
                  const ni = [...items];
                  ni[i].description = e.target.value;
                  setItems(ni);
                }}
              />
              <Input
                className="col-span-2"
                type="number"
                value={it.qty}
                onChange={(e) => {
                  const ni = [...items];
                  ni[i].qty = Number(e.target.value);
                  setItems(ni);
                }}
              />
              <Input
                className="col-span-4"
                type="number"
                value={it.unitPrice}
                onChange={(e) => {
                  const ni = [...items];
                  ni[i].unitPrice = Number(e.target.value);
                  setItems(ni);
                }}
              />
            </div>
          ))}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setItems([...items, { description: "", qty: 1, unitPrice: 0 }])}
          >
            + Qator
          </Button>
          <div>
            <label className="text-sm dark:text-white">Muddat (kun)</label>
            <Input value={duration} onChange={(e) => setDuration(e.target.value)} />
          </div>
          <div className="p-3 rounded-xl bg-craft-canvas dark:bg-[#17242E] text-lg font-heading font-bold text-craft-navy dark:text-craft-yellow">
            Jami: {subtotal.toLocaleString()} so&apos;m
          </div>
          <div className="flex gap-2">
            <Button onClick={submit}>Yuborish</Button>
            {saved && (
              <Button variant="outline" onClick={() => exportQuotePDF(saved)}>
                PDF yuklab olish
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      <Link href="/workshop" className="block mt-4 text-sm text-craft-green">
        ← Ustaxonaga qaytish
      </Link>
    </div>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen">
      <Header />
      <Suspense fallback={<div className="p-10">Yuklanmoqda...</div>}>
        <QuoteBuilder />
      </Suspense>
    </div>
  );
}
