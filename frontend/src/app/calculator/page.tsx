"use client";
import { useState } from "react";
import Decimal from "decimal.js";
import { Header } from "@/components/layout/header";
import { useAppStore } from "@/store/appStore";
import { t } from "@/i18n/translations";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function CalculatorPage() {
  const { lang } = useAppStore();
  const [qty, setQty] = useState("40");
  const [rate, setRate] = useState("35000");
  const [materials, setMaterials] = useState("600000");
  const [travel, setTravel] = useState("100000");
  const [discountPct, setDiscountPct] = useState("10");
  const [taxPct, setTaxPct] = useState("0");
  const [result, setResult] = useState<{ labor: string; subtotal: string; discount: string; total: string } | null>(null);

  const calc = () => {
    const q = new Decimal(qty || 0);
    const r = new Decimal(rate || 0);
    const m = new Decimal(materials || 0);
    const tr = new Decimal(travel || 0);
    const dp = new Decimal(discountPct || 0);
    const tp = new Decimal(taxPct || 0);
    const labor = q.mul(r);
    const subtotal = labor.plus(m).plus(tr);
    const discount = subtotal.mul(dp).div(100);
    const after = subtotal.minus(discount);
    const tax = after.mul(tp).div(100);
    const total = after.plus(tax);
    setResult({
      labor: labor.toFixed(2),
      subtotal: subtotal.toFixed(2),
      discount: discount.toFixed(2),
      total: total.toFixed(2),
    });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-6">
          {t(lang, "priceEstimator")}
        </h1>
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm dark:text-white">Miqdor (m² / soat)</label>
                <Input value={qty} onChange={(e) => setQty(e.target.value)} />
              </div>
              <div>
                <label className="text-sm dark:text-white">Birlik narx (so'm)</label>
                <Input value={rate} onChange={(e) => setRate(e.target.value)} />
              </div>
              <div>
                <label className="text-sm dark:text-white">Materiallar</label>
                <Input value={materials} onChange={(e) => setMaterials(e.target.value)} />
              </div>
              <div>
                <label className="text-sm dark:text-white">Yo'l xarajati</label>
                <Input value={travel} onChange={(e) => setTravel(e.target.value)} />
              </div>
              <div>
                <label className="text-sm dark:text-white">Chegirma (%)</label>
                <Input value={discountPct} onChange={(e) => setDiscountPct(e.target.value)} />
              </div>
              <div>
                <label className="text-sm dark:text-white">Soliq (%)</label>
                <Input value={taxPct} onChange={(e) => setTaxPct(e.target.value)} />
              </div>
            </div>
            <Button onClick={calc}>Hisoblash</Button>
            {result && (
              <div className="p-4 rounded-xl bg-craft-canvas dark:bg-[#17242E] space-y-2 text-sm">
                <div className="flex justify-between"><span className="dark:text-white/70">Ish haqi</span><b className="dark:text-white">{Number(result.labor).toLocaleString()} so'm</b></div>
                <div className="flex justify-between"><span className="dark:text-white/70">Oraliq summa</span><b className="dark:text-white">{Number(result.subtotal).toLocaleString()} so'm</b></div>
                <div className="flex justify-between"><span className="dark:text-white/70">Chegirma</span><b className="dark:text-white">−{Number(result.discount).toLocaleString()} so'm</b></div>
                <div className="flex justify-between pt-2 border-t dark:border-white/10"><span className="dark:text-white font-medium">Jami</span><b className="text-craft-navy dark:text-craft-yellow text-lg">{Number(result.total).toLocaleString()} so'm</b></div>
                <div className="text-xs text-craft-navy/60 dark:text-white/60 mt-2">
                  ⚠️ Bu taxminiy hisob, yakuniy taklif emas.
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
