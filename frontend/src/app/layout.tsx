import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";

export const metadata: Metadata = {
  title: "UstaTop — Ishonchli usta. Sifatli xizmat. Qulay tanlov.",
  description: "UstaTop — O'zbekistondagi mahalliy xizmatlar marketplace.",
  icons: { icon: [{ url: "/logo.svg", type: "image/svg+xml" }] },
};

export const viewport: Viewport = {
  themeColor: "#183B56",
  width: "device-width",
  initialScale: 1,
};

const themeScript = `
(function() {
  try {
    var s = localStorage.getItem("ustaTopStore");
    var t = s ? JSON.parse(s).state.theme : "system";
    var d = t === "dark" || (t === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    if (d) document.documentElement.classList.add("dark");
  } catch(e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
