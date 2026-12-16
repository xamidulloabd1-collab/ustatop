import { db } from "@/db";

export async function exportJSON() {
  const data = {
    version: 1,
    exportedAt: new Date().toISOString(),
    professionals: await db.professionals.toArray(),
    categories: await db.categories.toArray(),
    requests: await db.requests.toArray(),
    quotations: await db.quotations.toArray(),
    orders: await db.orders.toArray(),
    reviews: await db.reviews.toArray(),
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ustatop-backup-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export async function exportCSV() {
  const pros = await db.professionals.toArray();
  const headers = ["id", "name", "title", "categoryId", "experience", "rating", "startingPrice"];
  const rows = pros.map((p) =>
    [p.id, p.name, p.title, p.categoryId, p.experience, p.rating, p.startingPrice]
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(",")
  );
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ustatop-professionals-${Date.now()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
