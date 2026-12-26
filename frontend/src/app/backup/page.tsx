"use client";
import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { exportJSON, exportCSV } from "@/lib/export";
import { useState } from "react";

export default function BackupPage() {
  const [msg, setMsg] = useState("");
  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-6">
          Backup va Eksport
        </h1>
        <Card>
          <CardContent className="pt-6 space-y-3">
            <Button className="w-full" onClick={() => { exportJSON(); setMsg("JSON yuklab olindi"); }}>
              JSON backup yuklab olish
            </Button>
            <Button variant="outline" className="w-full" onClick={() => { exportCSV(); setMsg("CSV yuklab olindi"); }}>
              CSV eksport
            </Button>
            {msg && <div className="text-sm text-craft-green">{msg}</div>}
            <p className="text-xs text-craft-navy/50 dark:text-white/50">
              Barcha ma'lumotlar brauzeringizdagi IndexedDB'da saqlanadi.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
