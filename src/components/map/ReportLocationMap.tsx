"use client";

import { Check, Copy, ExternalLink, MapPin } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  formatCoordinates,
  getGoogleMapsUrl,
  getOpenStreetMapUrl,
  latLngToWorldPixel,
} from "@/lib/coordinates";

const TILE_SIZE = 256;
const VIEW_ZOOM = 16;

interface ReportLocationMapProps {
  latitude: number;
  longitude: number;
  label?: string;
}

export function ReportLocationMap({ latitude, longitude, label }: ReportLocationMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 520, height: 220 });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({ width: rect.width, height: rect.height });
      }
    };

    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const centerWorld = useMemo(
    () => latLngToWorldPixel(latitude, longitude, VIEW_ZOOM, TILE_SIZE),
    [latitude, longitude]
  );

  const tiles = useMemo(() => {
    const halfW = size.width / 2;
    const halfH = size.height / 2;
    const minTileX = Math.floor((centerWorld.x - halfW) / TILE_SIZE);
    const maxTileX = Math.floor((centerWorld.x + halfW) / TILE_SIZE);
    const minTileY = Math.floor((centerWorld.y - halfH) / TILE_SIZE);
    const maxTileY = Math.floor((centerWorld.y + halfH) / TILE_SIZE);
    const maxIndex = Math.pow(2, VIEW_ZOOM);

    const list: Array<{
      key: string;
      url: string;
      left: number;
      top: number;
    }> = [];

    for (let tx = minTileX; tx <= maxTileX; tx++) {
      for (let ty = minTileY; ty <= maxTileY; ty++) {
        if (ty < 0 || ty >= maxIndex) continue;
        const wrappedX = ((tx % maxIndex) + maxIndex) % maxIndex;
        list.push({
          key: `${VIEW_ZOOM}-${tx}-${ty}`,
          url: `https://tile.openstreetmap.org/${VIEW_ZOOM}/${wrappedX}/${ty}.png`,
          left: tx * TILE_SIZE - (centerWorld.x - halfW),
          top: ty * TILE_SIZE - (centerWorld.y - halfH),
        });
      }
    }
    return list;
  }, [centerWorld.x, centerWorld.y, size.width, size.height]);

  const coordText = formatCoordinates(latitude, longitude);
  const googleMapsUrl = getGoogleMapsUrl(latitude, longitude);
  const osmUrl = getOpenStreetMapUrl(latitude, longitude, VIEW_ZOOM);

  async function handleCopyCoords() {
    try {
      await navigator.clipboard.writeText(coordText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silent
    }
  }

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-batu">
          Titik Koordinat Lokasi
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-[6px] border border-hijau-border bg-hijau-muda px-2.5 py-1 text-xs font-semibold text-hijau-rambu transition-colors hover:bg-emerald-100"
          >
            <span>Buka di Google Maps</span>
            <ExternalLink size={12} strokeWidth={2} aria-hidden="true" />
          </a>
          <a
            href={osmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-[6px] border border-garis bg-kertas px-2.5 py-1 text-xs font-medium text-batu transition-colors hover:bg-permukaan hover:text-aspal"
          >
            <span>OSM</span>
            <ExternalLink size={12} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Read-only Map Viewport */}
      <div
        ref={containerRef}
        role="img"
        aria-label={`Peta titik lokasi laporan di koordinat ${coordText}${label ? `, ${label}` : ""}`}
        className="relative h-[220px] w-full overflow-hidden rounded-[10px] border border-garis bg-[#EAEFED]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(6,95,70,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(6,95,70,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      >
        {tiles.map((tile) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={tile.key}
            src={tile.url}
            alt=""
            width={TILE_SIZE}
            height={TILE_SIZE}
            draggable={false}
            className="pointer-events-none absolute max-w-none"
            style={{
              left: `${tile.left}px`,
              top: `${tile.top}px`,
              width: `${TILE_SIZE}px`,
              height: `${TILE_SIZE}px`,
            }}
          />
        ))}

        {/* Centered Pin Marker with subtle pulse ring */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-full">
          <div className="relative flex flex-col items-center">
            <span
              aria-hidden="true"
              className="absolute top-1/2 -translate-y-1/2 h-14 w-14 rounded-full bg-hijau-rambu/25 animate-pulse-ring"
            />
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-white bg-hijau-rambu text-white shadow-[0_6px_18px_rgba(6,95,70,0.45)]">
              <MapPin size={19} strokeWidth={2.25} aria-hidden="true" />
            </span>
            <span className="relative -mt-1 h-2.5 w-2.5 rotate-45 border-b-2 border-r-2 border-white bg-hijau-rambu" />
          </div>
        </div>

        {/* Floating Coordinates Bar */}
        <div className="absolute bottom-2 left-2 z-20 flex items-center gap-2 rounded-[8px] border border-garis bg-white/95 px-2.5 py-1.5 shadow-sm backdrop-blur-sm">
          <span className="font-mono text-xs font-semibold text-aspal tabular-nums">{coordText}</span>
          <button
            type="button"
            onClick={handleCopyCoords}
            aria-label="Salin koordinat lokasi"
            className="inline-flex h-6 w-6 items-center justify-center rounded-[4px] text-batu transition-colors hover:bg-permukaan hover:text-hijau-rambu cursor-pointer"
          >
            {copied ? (
              <Check size={13} strokeWidth={2.5} className="text-emerald-600" aria-hidden="true" />
            ) : (
              <Copy size={13} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Attribution */}
        <div className="absolute bottom-1.5 right-2 z-20 rounded bg-white/85 px-1.5 py-0.5 text-[10px] text-batu backdrop-blur-xs">
          ©{" "}
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-aspal"
          >
            OpenStreetMap
          </a>
        </div>
      </div>
    </div>
  );
}
