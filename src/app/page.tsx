"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useAppStore } from "@/store/appStore";
import { t } from "@/i18n/translations";
import { db, Professional } from "@/db/index";
import { CATEGORIES, seedDemoData, REGIONS } from "@/db/seed";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CategoryIcon } from "@/components/brand/icon";
import {
  Search, MapPin, Star, Shield, CheckCircle2, ListChecks, Users, Send, Scale,
  Calculator, MessageSquare, Calendar, TrendingUp
} from "lucide-react";

export default function HomePage() {
  const { lang, region } = useAppStore();
  const [query, setQuery] = useState("");
  const [pros, setPros] = useState<Professional[]>([]);

  useEffect(() => {
    seedDemoData().then(async () => {
      const list = await db.professionals.toArray();
      setPros(list);
    });
  }, []);

  return (
    <div className="min-h-screen bg-craft-canvas dark:bg-craft-dark">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-craft-navy text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(244,185,66,0.25),transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 py-12 sm:py-16 md:py-24 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs mb-6">
              <Shield className="w-3 h-3 text-craft-yellow" />
              {lang === "uz" ? "Ishonchli ustalar platformasi" : lang === "ru" ? "Платформа надёжных мастеров" : "Reliable masters platform"}
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              {t(lang, "heroTitle")}
            </h1>
            <p className="text-white/80 text-base sm:text-lg mb-8">{t(lang, "slogan")}</p>

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-craft-navy" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t(lang, "searchPlaceholder")}
                  className="w-full h-12 sm:h-14 pl-11 pr-4 rounded-xl text-craft-navy focus:outline-none focus:ring-2 focus:ring-craft-yellow text-sm sm:text-base"
                />
              </div>
              <Link href={`/professionals?q=${encodeURIComponent(query)}`}>
                <Button size="lg" className="h-12 sm:h-14 w-full sm:w-auto btn-press">{t(lang, "search")}</Button>
              </Link>
            </div>

            <div className="flex flex-wrap gap-2">
              {["Santexnika", "Elektrik", "Tozalash", "Qurilish", "Konditsioner"].map((s, i) => (
                <Link key={s} href={`/categories/${s.toLowerCase()}`}>
                  <span className={`px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-sm cursor-pointer transition stagger-${i + 1} animate-fade-in`}>
                    {s}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="relative hidden md:block animate-scale-in stagger-2">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-craft-yellow/30 to-transparent p-2">
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=900&q=80"
                alt="Usta"
                className="rounded-2xl w-full h-[420px] object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white rounded-2xl p-4 flex items-center gap-3 shadow-lg animate-float">
                <div className="w-10 h-10 rounded-full bg-craft-green grid place-items-center">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-craft-navy font-semibold text-sm">Demo ma'lumot</div>
                  <div className="text-craft-navy/60 text-xs">{region} · 60+ usta</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-craft-navy dark:text-white mb-6 sm:mb-8 animate-fade-in">
          {t(lang, "popularCategories")}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {CATEGORIES.slice(0, 12).map((cat, i) => (
            <Link key={cat.id} href={`/categories/${cat.slug}`}>
              <Card className={`p-4 sm:p-5 card-hover cursor-pointer text-center stagger-${(i % 6) + 1} animate-fade-in-up`}>
                <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 sm:mb-3 rounded-xl bg-craft-yellow/20 grid place-items-center">
                  <CategoryIcon name={cat.icon} size={22} className="text-craft-navy dark:text-craft-yellow" />
                </div>
                <div className="font-medium text-xs sm:text-sm text-craft-navy dark:text-white">{cat.name[lang]}</div>
              </Card>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/categories">
            <Button variant="outline" className="btn-press">{t(lang, "categories")}</Button>
          </Link>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="bg-white dark:bg-[#1a2c3a] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-craft-navy dark:text-white mb-8 sm:mb-12 text-center animate-fade-in">
            Platforma imkoniyatlari
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              { Icon: MapPin, title: "Xarita orqali qidiruv", desc: "Yaqin hududdagi ustalarni xaritada ko'ring" },
              { Icon: Calculator, title: "Narx kalkulyatori", desc: "Taxminiy xarajatni oldindan hisoblang" },
              { Icon: Scale, title: "Takliflarni solishtirish", desc: "Bir nechta ustaning taklifini yonma-yon ko'ring" },
              { Icon: MessageSquare, title: "Lokal xabarlar", desc: "Ustalar bilan bevosita yozishingiz" },
              { Icon: Calendar, title: "Kalendar va bron", desc: "Bo'sh vaqtni tanlang, ikki marta band qilish oldini oling" },
              { Icon: TrendingUp, title: "Biznes analitika", desc: "Ustalar uchun daromad va buyurtma statistikasi" },
            ].map((f, i) => (
              <Card key={i} className={`p-5 sm:p-6 card-hover stagger-${(i % 6) + 1} animate-fade-in-up`}>
                <div className="w-12 h-12 rounded-xl bg-craft-green/15 grid place-items-center mb-4">
                  <f.Icon className="w-6 h-6 text-craft-green" />
                </div>
                <h3 className="font-heading font-semibold text-craft-navy dark:text-white mb-1">{f.title}</h3>
                <p className="text-sm text-craft-navy/70 dark:text-white/70">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROS */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-craft-navy dark:text-white mb-6 sm:mb-8 animate-fade-in">
          {t(lang, "featuredPros")}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {pros.slice(0, 3).map((p, i) => (
            <Link key={p.id} href={`/professionals/${p.id}`}>
              <Card className={`p-5 sm:p-6 card-hover cursor-pointer h-full stagger-${i + 1} animate-fade-in-up`}>
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-craft-navy text-craft-yellow grid place-items-center font-heading font-bold text-lg sm:text-xl shrink-0">
                    {p.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-heading font-semibold text-craft-navy dark:text-white truncate">{p.name}</h3>
                    <p className="text-sm text-craft-navy/60 dark:text-white/60 truncate">{p.title}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 fill-craft-yellow text-craft-yellow" />
                      <span className="text-sm font-medium dark:text-white">{p.rating}</span>
                      <span className="text-xs text-craft-navy/50 dark:text-white/50">({p.reviewCount})</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-craft-navy/70 dark:text-white/70 mt-4 line-clamp-2">{p.bio}</p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-craft-navy/10 dark:border-white/10">
                  <div className="text-sm text-craft-navy/60 dark:text-white/60 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {p.regions[0]}
                  </div>
                  <div className="font-heading font-bold text-craft-navy dark:text-craft-yellow">
                    {p.startingPrice.toLocaleString()} so'm
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white dark:bg-[#1a2c3a] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-craft-navy dark:text-white mb-8 sm:mb-12 text-center animate-fade-in">
            {t(lang, "howItWorks")}
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { n: "1", title: t(lang, "step1"), desc: "24 ta kategoriyadan tanlang", Icon: ListChecks },
              { n: "2", title: t(lang, "step2"), desc: "Reyting, tajriba, narx bo'yicha", Icon: Users },
              { n: "3", title: t(lang, "step3"), desc: "Bir nechta ustaga yuboring", Icon: Send },
              { n: "4", title: t(lang, "step4"), desc: "Eng yaxshi taklifni tanlang", Icon: Scale },
            ].map((s, i) => (
              <div key={i} className={`relative stagger-${i + 1} animate-fade-in-up`}>
                <div className="w-12 h-12 rounded-xl bg-craft-yellow grid place-items-center font-heading font-bold text-craft-navy mb-4">
                  {s.n}
                </div>
                <s.Icon className="w-6 h-6 text-craft-green mb-3" />
                <h3 className="font-heading font-semibold text-craft-navy dark:text-white mb-2">{s.title}</h3>
                <p className="text-sm text-craft-navy/70 dark:text-white/70">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REGIONS */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-craft-navy dark:text-white mb-6 sm:mb-8 text-center">
          O'zbekiston bo'ylab
        </h2>
        <div className="flex flex-wrap justify-center gap-2">
          {REGIONS.map((r) => (
            <span key={r} className="px-3 sm:px-4 py-2 rounded-full bg-white dark:bg-[#1f303e] border border-craft-navy/10 dark:border-white/10 text-xs sm:text-sm text-craft-navy dark:text-white card-hover">
              {r}
            </span>
          ))}
        </div>
      </section>

      {/* SAFETY */}
      <section className="bg-craft-navy text-white py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <Shield className="w-12 h-12 text-craft-yellow mx-auto mb-4 animate-float" />
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">Xavfsizlik birinchi o'rinda</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8 text-sm sm:text-base">
            Ish hajmi va narxini oldindan kelishib oling, to'lov ma'lumotlarini xabarda yubormang.
            Shubhali e'lonlar haqida xabar bering.
          </p>
          <Link href="/safety">
            <Button className="btn-press">Batafsil</Button>
          </Link>
        </div>
      </section>

      {/* PRICING */}
      <section className="max-w-5xl mx-auto px-4 py-12 sm:py-16">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-craft-navy dark:text-white mb-8 sm:mb-12 text-center animate-fade-in">
          {t(lang, "pricing")}
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          <Card className="p-6 sm:p-8 text-center card-hover">
            <div className="text-sm font-medium text-craft-green mb-2">Mijozlar</div>
            <div className="font-heading text-3xl sm:text-4xl font-bold text-craft-navy dark:text-white mb-2">0</div>
            <div className="text-sm text-craft-navy/60 dark:text-white/60 mb-6">so'm / oy</div>
            <ul className="text-sm text-left space-y-2 text-craft-navy/80 dark:text-white/80">
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-craft-green flex-shrink-0" /> Cheksiz qidiruv</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-craft-green flex-shrink-0" /> So'rov yuborish</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-craft-green flex-shrink-0" /> Takliflarni solishtirish</li>
            </ul>
          </Card>
          <Card className="p-6 sm:p-8 text-center ring-2 ring-craft-yellow card-hover">
            <div className="text-xs font-medium bg-craft-yellow text-craft-navy inline-block px-2 py-1 rounded-full mb-2">Tavsiya</div>
            <div className="text-sm font-medium text-craft-navy dark:text-white mb-2">UstaTop Professional</div>
            <div className="font-heading text-3xl sm:text-4xl font-bold text-craft-navy dark:text-white mb-2">59 000</div>
            <div className="text-sm text-craft-navy/60 dark:text-white/60 mb-6">so'm / oy</div>
            <ul className="text-sm text-left space-y-2 text-craft-navy/80 dark:text-white/80">
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-craft-green flex-shrink-0" /> Shaxsiy profil</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-craft-green flex-shrink-0" /> Kalendar va jadval</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-craft-green flex-shrink-0" /> Biznes analitika</li>
            </ul>
          </Card>
          <Card className="p-6 sm:p-8 text-center card-hover sm:col-span-2 md:col-span-1">
            <div className="text-sm font-medium text-craft-navy dark:text-white mb-2">UstaTop Business</div>
            <div className="font-heading text-3xl sm:text-4xl font-bold text-craft-navy dark:text-white mb-2">149 000</div>
            <div className="text-sm text-craft-navy/60 dark:text-white/60 mb-6">so'm / oy</div>
            <ul className="text-sm text-left space-y-2 text-craft-navy/80 dark:text-white/80">
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-craft-green flex-shrink-0" /> Jamoa profillari</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-craft-green flex-shrink-0" /> Ko'p hudud</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-craft-green flex-shrink-0" /> Integratsiyalar</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-craft-navy text-white/80 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-xl bg-craft-yellow grid place-items-center font-heading font-bold text-craft-navy">U</div>
                <span className="font-heading font-bold text-lg text-white">UstaTop</span>
              </div>
              <p className="text-sm">{t(lang, "footer")}</p>
            </div>
            <div>
              <h4 className="font-heading font-semibold text-white mb-3 text-sm">Platforma</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/categories" className="hover:text-craft-yellow transition">Kategoriyalar</Link></li>
                <li><Link href="/professionals" className="hover:text-craft-yellow transition">Ustalar</Link></li>
                <li><Link href="/map" className="hover:text-craft-yellow transition">Xarita</Link></li>
                <li><Link href="/calculator" className="hover:text-craft-yellow transition">Kalkulyator</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-semibold text-white mb-3 text-sm">Ustalar uchun</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/become-professional" className="hover:text-craft-yellow transition">Usta bo'lish</Link></li>
                <li><Link href="/workshop" className="hover:text-craft-yellow transition">Ustaxona</Link></li>
                <li><Link href="/workshop/insights" className="hover:text-craft-yellow transition">Analitika</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-semibold text-white mb-3 text-sm">Yordam</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/safety" className="hover:text-craft-yellow transition">Xavfsizlik</Link></li>
                <li><Link href="/help" className="hover:text-craft-yellow transition">Yordam</Link></li>
                <li><Link href="/settings" className="hover:text-craft-yellow transition">Sozlamalar</Link></li>
                <li><Link href="/backup" className="hover:text-craft-yellow transition">Backup</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-6 border-t border-white/10 text-xs text-white/50 text-center sm:text-left">
            © 2025 UstaTop. Barcha ma'lumotlar lokal saqlanadi. Demo ma'lumot.
          </div>
        </div>
      </footer>
    </div>
  );
}
