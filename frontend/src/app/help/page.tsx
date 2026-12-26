"use client";
import { Header } from "@/components/layout/header";
import { Card } from "@/components/ui/card";

export default function HelpPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-6">Yordam</h1>
        <Card className="p-6 space-y-4 dark:text-white">
          <p>UstaTop — mahalliy xizmatlar marketplace. Barcha ma'lumotlar brauzeringizda saqlanadi.</p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>Kategoriyadan xizmat tanlang.</li>
            <li>Usta profilini ko'rib chiqing.</li>
            <li>So'rov yuboring — takliflar oling.</li>
            <li>Eng mos taklifni qabul qiling.</li>
          </ul>
          <p className="text-sm text-craft-navy/60 dark:text-white/60">
            Demo versiyada real to'lovlar, xabar almashinuvi va tashqi integratsiyalar yo'q.
          </p>
        </Card>
      </div>
    </div>
  );
}
