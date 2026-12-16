"use client";
import { Header } from "@/components/layout/header";
import { Card } from "@/components/ui/card";

export default function SafetyPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-6">Xavfsizlik</h1>
        <Card className="p-6 space-y-3 dark:text-white text-sm">
          <p>• Ish hajmi va narxini oldindan kelishib oling.</p>
          <p>• Xavfli xizmatlar uchun malakali mutaxassis jalb qiling.</p>
          <p>• Ortiqcha shaxsiy ma'lumotlarni ulashmang.</p>
          <p>• To'lov ma'lumotlarini xabarda yubormang.</p>
          <p>• Shubhali e'lonlar haqida xabar bering.</p>
        </Card>
      </div>
    </div>
  );
}
