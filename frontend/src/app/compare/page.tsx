"use client";
import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { db, Professional } from "@/db";
import { useAppStore } from "@/store/appStore";
import { Card } from "@/components/ui/card";

export default function ComparePage() {
  const { compareList, toggleCompare } = useAppStore();
  const [pros, setPros] = useState<Professional[]>([]);
  useEffect(() => {
    db.professionals.toArray().then((all) => setPros(all.filter((p) => compareList.includes(p.id))));
  }, [compareList]);

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-6">
          Solishtirish ({pros.length}/4)
        </h1>
        {pros.length === 0 && (
          <div className="p-10 text-center text-craft-navy/60 dark:text-white/60">
            Solishtirish ro'yxati bo'sh.
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b dark:border-white/10">
                <th className="text-left p-3 text-craft-navy/60 dark:text-white/60">Xususiyat</th>
                {pros.map((p) => (
                  <th key={p.id} className="p-3 text-craft-navy dark:text-white text-left">
                    {p.name}
                    <button onClick={() => toggleCompare(p.id)} className="ml-2 text-xs text-red-500">
                      ✕
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b dark:border-white/10">
                <td className="p-3 text-craft-navy/70 dark:text-white/70">Mutaxassislik</td>
                {pros.map((p) => <td key={p.id} className="p-3 dark:text-white">{p.title}</td>)}
              </tr>
              <tr className="border-b dark:border-white/10">
                <td className="p-3 text-craft-navy/70 dark:text-white/70">Tajriba</td>
                {pros.map((p) => <td key={p.id} className="p-3 dark:text-white">{p.experience} yil</td>)}
              </tr>
              <tr className="border-b dark:border-white/10">
                <td className="p-3 text-craft-navy/70 dark:text-white/70">Reyting</td>
                {pros.map((p) => <td key={p.id} className="p-3 dark:text-white">{p.rating} ⭐</td>)}
              </tr>
              <tr className="border-b dark:border-white/10">
                <td className="p-3 text-craft-navy/70 dark:text-white/70">Narx</td>
                {pros.map((p) => <td key={p.id} className="p-3 dark:text-white">{p.startingPrice.toLocaleString()} so'm</td>)}
              </tr>
              <tr>
                <td className="p-3 text-craft-navy/70 dark:text-white/70">Hudud</td>
                {pros.map((p) => <td key={p.id} className="p-3 dark:text-white">{p.regions[0]}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
