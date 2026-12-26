"use client";
import Link from "next/link";
import { useState } from "react";
import { useAppStore } from "@/store/appStore";
import { t, Lang } from "@/i18n/translations";
import { Button } from "@/components/ui/button";
import { MapPin, Heart, FileText, Scale, Menu, X, Sun, Moon, Monitor } from "lucide-react";
import { REGIONS } from "@/db/seed";
import { LogoFull } from "@/components/brand/logo";

export function Header() {
  const { lang, setLang, region, setRegion, favorites, compareList, theme, setTheme } = useAppStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const cycleTheme = () => {
    const order: Array<"light" | "dark" | "system"> = ["light", "dark", "system"];
    const idx = order.indexOf(theme);
    setTheme(order[(idx + 1) % order.length]);
  };

  const ThemeIcon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#17242E]/95 backdrop-blur border-b border-craft-navy/10 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 h-16 flex items-center gap-2 sm:gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <LogoFull size={34} />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1 ml-4">
          <Link href="/categories" className="px-3 py-2 rounded-lg text-sm hover:bg-craft-navy/5 dark:hover:bg-white/10 dark:text-white transition">
            {t(lang, "categories")}
          </Link>
          <Link href="/professionals" className="px-3 py-2 rounded-lg text-sm hover:bg-craft-navy/5 dark:hover:bg-white/10 dark:text-white transition">
            {t(lang, "professionals")}
          </Link>
          <Link href="/map" className="px-3 py-2 rounded-lg text-sm hover:bg-craft-navy/5 dark:hover:bg-white/10 dark:text-white transition">
            {t(lang, "map")}
          </Link>
          <Link href="/calculator" className="px-3 py-2 rounded-lg text-sm hover:bg-craft-navy/5 dark:hover:bg-white/10 dark:text-white transition">
            {t(lang, "calculator")}
          </Link>
          <Link href="/workshop" className="px-3 py-2 rounded-lg text-sm hover:bg-craft-navy/5 dark:hover:bg-white/10 dark:text-white transition">
            {t(lang, "workshop")}
          </Link>
        </nav>

        <div className="flex-1" />

        {/* Region — desktop */}
        <div className="hidden md:flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-craft-green" />
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="text-sm bg-transparent border border-craft-navy/20 dark:border-white/20 rounded-lg px-2 py-1 dark:text-white focus:outline-none focus:ring-2 focus:ring-craft-yellow max-w-[140px]"
          >
            {REGIONS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        {/* Language */}
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value as Lang)}
          className="text-sm bg-transparent border border-craft-navy/20 dark:border-white/20 rounded-lg px-2 py-1 dark:text-white focus:outline-none focus:ring-2 focus:ring-craft-yellow"
        >
          <option value="uz">UZ</option>
          <option value="ru">RU</option>
          <option value="en">EN</option>
        </select>

        {/* Theme toggle */}
        <button
          onClick={cycleTheme}
          className="p-2 rounded-lg hover:bg-craft-navy/5 dark:hover:bg-white/10 transition btn-press"
          title={`Theme: ${theme}`}
          aria-label="Toggle theme"
        >
          <ThemeIcon className="w-5 h-5 dark:text-white" />
        </button>

        {/* Favorites */}
        <Link href="/favorites" className="relative p-2 rounded-lg hover:bg-craft-navy/5 dark:hover:bg-white/10 transition">
          <Heart className="w-5 h-5 dark:text-white" />
          {favorites.length > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-craft-yellow text-craft-navy text-[10px] font-bold grid place-items-center animate-scale-in">
              {favorites.length}
            </span>
          )}
        </Link>

        <Link href="/compare" className="hidden md:block relative p-2 rounded-lg hover:bg-craft-navy/5 dark:hover:bg-white/10 transition">
          <Scale className="w-5 h-5 dark:text-white" />
          {compareList.length > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-craft-yellow text-craft-navy text-[10px] font-bold grid place-items-center">
              {compareList.length}
            </span>
          )}
        </Link>

        <Link href="/requests" className="hidden md:block p-2 rounded-lg hover:bg-craft-navy/5 dark:hover:bg-white/10 transition">
          <FileText className="w-5 h-5 dark:text-white" />
        </Link>

        <Link href="/login" className="hidden md:block px-3 py-2 rounded-lg text-sm hover:bg-craft-navy/5 dark:hover:bg-white/10 dark:text-white transition">Kirish</Link>
        <Link href="/requests/new" className="hidden sm:block">
          <Button size="sm" className="btn-press">{t(lang, "postRequest")}</Button>
        </Link>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg hover:bg-craft-navy/5 dark:hover:bg-white/10 transition"
          aria-label="Menu"
        >
          {mobileOpen ? <X className="w-5 h-5 dark:text-white" /> : <Menu className="w-5 h-5 dark:text-white" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-craft-navy/10 dark:border-white/10 bg-white dark:bg-[#17242E] animate-fade-in">
          <nav className="px-4 py-3 space-y-1">
            {[
              { href: "/categories", label: t(lang, "categories") },
              { href: "/professionals", label: t(lang, "professionals") },
              { href: "/map", label: t(lang, "map") },
              { href: "/calculator", label: t(lang, "calculator") },
              { href: "/workshop", label: t(lang, "workshop") },
              { href: "/requests", label: t(lang, "requests") },
              { href: "/orders", label: t(lang, "orders") },
              { href: "/messages", label: t(lang, "messages") },
              { href: "/favorites", label: t(lang, "favorites") },
              { href: "/compare", label: t(lang, "compare") },
              { href: "/settings", label: t(lang, "settings") },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm text-craft-navy dark:text-white hover:bg-craft-navy/5 dark:hover:bg-white/10 transition"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/requests/new" onClick={() => setMobileOpen(false)} className="block pt-2">
              <Button className="w-full">{t(lang, "postRequest")}</Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
