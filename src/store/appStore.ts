import { create } from "zustand";
import { persist } from "zustand/middleware";

type Lang = "uz" | "ru" | "en";

interface AppState {
  lang: Lang;
  theme: "light" | "dark" | "system";
  region: string;
  activeRole: "customer" | "professional" | "admin";
  favorites: string[];
  compareList: string[];
  setLang: (l: Lang) => void;
  setTheme: (t: "light" | "dark" | "system") => void;
  setRegion: (r: string) => void;
  setRole: (r: "customer" | "professional" | "admin") => void;
  toggleFavorite: (id: string) => void;
  toggleCompare: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      lang: "uz",
      theme: "system",
      region: "Toshkent shahri",
      activeRole: "customer",
      favorites: [],
      compareList: [],
      setLang: (lang) => set({ lang }),
      setTheme: (theme) => set({ theme }),
      setRegion: (region) => set({ region }),
      setRole: (activeRole) => set({ activeRole }),
      toggleFavorite: (id) => {
        const f = get().favorites;
        set({ favorites: f.includes(id) ? f.filter(x => x !== id) : [...f, id] });
      },
      toggleCompare: (id) => {
        const c = get().compareList;
        if (c.includes(id)) set({ compareList: c.filter(x => x !== id) });
        else if (c.length < 4) set({ compareList: [...c, id] });
      },
    }),
    { name: "ustaTopStore" }
  )
);
