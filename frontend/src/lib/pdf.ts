import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { Quotation } from "@/db";

interface JsPDFWithAutoTable extends jsPDF {
  lastAutoTable?: { finalY: number };
}

export function exportQuotePDF(q: Quotation) {
  const doc = new jsPDF();
  doc.setFillColor(24, 59, 86);
  doc.rect(0, 0, 210, 30, "F");
  doc.setTextColor(244, 185, 66);
  doc.setFontSize(20);
  doc.text("UstaTop", 14, 15);
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.text("Ishonchli usta. Sifatli xizmat.", 14, 23);

  doc.setTextColor(24, 59, 86);
  doc.setFontSize(14);
  doc.text("Taklif (Quotation)", 14, 45);
  doc.setFontSize(9);
  doc.text(`ID: ${q.id}`, 14, 52);
  doc.text(`Sana: ${new Date(q.createdAt).toLocaleDateString("uz-UZ")}`, 14, 57);
  doc.text(`Muddat: ${q.duration} kun`, 14, 62);

  autoTable(doc, {
    startY: 70,
    head: [["Tavsif", "Miqdor", "Narx", "Jami"]],
    body: q.items.map((i) => [
      i.description,
      i.qty,
      i.unitPrice.toLocaleString(),
      (i.qty * i.unitPrice).toLocaleString(),
    ]),
    headStyles: { fillColor: [24, 59, 86], textColor: [244, 185, 66] },
  });

  const finalY = (doc as JsPDFWithAutoTable).lastAutoTable?.finalY ?? 200;
  doc.setFontSize(12);
  doc.setTextColor(24, 59, 86);
  doc.text(`Jami: ${q.total.toLocaleString()} so'm`, 14, finalY + 10);
  doc.setFontSize(8);
  doc.setTextColor(120, 120, 120);
  doc.text("Demo hujjat — UstaTop. Yakuniy shartnoma emas.", 14, 285);

  doc.save(`ustatop-quote-${q.id}.pdf`);
}
