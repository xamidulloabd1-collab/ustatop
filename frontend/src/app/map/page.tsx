"use client";
import { useEffect, useRef, useState } from "react";
import { Header } from "@/components/layout/header";
import { db, Professional } from "@/db";
import { Card } from "@/components/ui/card";
import type { Map as MapLibreMap, Marker } from "maplibre-gl";

export default function MapPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let map: MapLibreMap | null = null;
    const markers: Marker[] = [];

    (async () => {
      try {
        const maplibregl = await import("maplibre-gl");
        await import("maplibre-gl/dist/maplibre-gl.css");

        const pros = await db.professionals.toArray();

        const mapInstance = new maplibregl.Map({
          container: ref.current!,
          style: "https://demotiles.maplibre.org/style.json",
          center: [69.24, 41.31],
          zoom: 11,
        });
        map = mapInstance;

        mapInstance.on("load", () => {
          setLoading(false);
          pros.forEach((p: Professional) => {
            const marker = new maplibregl.Marker({ color: "#F4B942" })
              .setLngLat([p.location.lng, p.location.lat])
              .setPopup(
                new maplibregl.Popup({ offset: 25 }).setHTML(
                  `<div style="padding:4px;font-family:sans-serif">
                    <b>${p.name}</b><br/>
                    ${p.title}<br/>
                    ⭐ ${p.rating} · ${p.startingPrice.toLocaleString()} so&apos;m
                  </div>`
                )
              )
              .addTo(mapInstance);
            markers.push(marker);
          });
        });

        mapInstance.on("error", (e: unknown) => {
          console.warn("Map error:", e);
        });
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "Xaritani yuklab bo'lmadi";
        setError(msg);
        setLoading(false);
      }
    })();

    return () => {
      markers.forEach((m) => m.remove());
      if (map) map.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-craft-canvas dark:bg-craft-dark">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="font-heading text-2xl font-bold text-craft-navy dark:text-white mb-4">
          Xarita
        </h1>

        {error ? (
          <Card className="p-6 text-center">
            <p className="text-craft-navy dark:text-white mb-2">
              Xarita yuklanmadi: {error}
            </p>
            <p className="text-sm text-craft-navy/60 dark:text-white/60">
              Internet aloqasini tekshiring yoki keyinroq urinib ko&apos;ring.
            </p>
          </Card>
        ) : (
          <Card className="overflow-hidden relative">
            <div ref={ref} style={{ height: "70vh", width: "100%" }} />
            {loading && (
              <div className="absolute inset-0 grid place-items-center bg-white/70 dark:bg-black/40">
                <div className="text-craft-navy dark:text-white text-sm">
                  Xarita yuklanmoqda...
                </div>
              </div>
            )}
          </Card>
        )}

        <p className="text-xs text-craft-navy/50 dark:text-white/50 mt-2">
          Demo xarita. Ustalar lokatsiyalari taxminiy. Xarita manbasi: MapLibre demo tiles.
        </p>
      </div>
    </div>
  );
}
