"use client";
import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { db, Message } from "@/db";
import { useAppStore } from "@/store/appStore";
import { t } from "@/i18n/translations";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";

const CONV_ID = "conv_local";

export default function MessagesPage() {
  const { lang } = useAppStore();
  const [msgs, setMsgs] = useState<Message[]>([]);
  const [text, setText] = useState("");

  const load = () => db.messages.where("conversationId").equals(CONV_ID).sortBy("createdAt").then(setMsgs);
  useEffect(() => { load(); }, []);

  const send = async () => {
    if (!text.trim()) return;
    await db.messages.add({
      id: "m_" + Date.now(),
      conversationId: CONV_ID,
      senderId: "local_customer",
      text: text.trim(),
      createdAt: Date.now(),
      read: false,
    });
    setText("");
    load();
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-2">
          {t(lang, "messages")}
        </h1>
        <p className="text-xs text-craft-navy/50 dark:text-white/50 mb-6">
          Demo chat — barcha xabarlar lokal saqlanadi.
        </p>

        <Card className="p-4">
          <div className="space-y-2 max-h-[400px] overflow-y-auto mb-4">
            {msgs.length === 0 && (
              <div className="text-sm text-craft-navy/50 dark:text-white/50 text-center py-8">
                Hozircha xabarlar yo'q.
              </div>
            )}
            {msgs.map((m) => (
              <div
                key={m.id}
                className={`p-2.5 rounded-xl max-w-[80%] text-sm ${
                  m.senderId === "local_customer"
                    ? "bg-craft-yellow/30 ml-auto text-craft-navy dark:text-white"
                    : "bg-craft-navy/5 dark:bg-white/10 dark:text-white"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Xabar yozing..."
            />
            <Button onClick={send}><Send className="w-4 h-4" /></Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
