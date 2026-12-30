"use client";

import {
  Crosshair,
  Loader2,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Button } from "@/components/ui/Button";
import {
  BANDAR_LAMPUNG_CENTER,
  formatCoordinates,
  latLngToWorldPixel,
  roundCoordinate,
  worldPixelToLatLng,
  type Coordinates,
} from "@/lib/coordinates";

const TILE_SIZE = 256;
const MIN_ZOOM = 11;
const MAX_ZOOM = 18;
const DEFAULT_ZOOM = 14;

interface LocationPickerMapProps {
  value: Coordinates | null;
  onChange: (coords: Coordinates | null) => void;
  focusCenter?: Coordinates | null;
}

export function LocationPickerMap({
  value,
  onChange,
  focusCenter = null,
}: LocationPickerMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 640, height: 320 });
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const [center, setCenter] = useState<Coordinates>(value ?? focusCenter ?? BANDAR_LAMPUNG_CENTER);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startCenterPx: { x: number; y: number };
    moved: boolean;
  } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Measure container width responsively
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

  // Recenter when user selects a different kecamatan (if no pin has been dropped yet)
  const prevFocusRef = useRef<string | null>(null);
  useEffect(() => {
    if (!focusCenter || value) return;
    const key = `${focusCenter.latitude},${focusCenter.longitude}`;
    if (prevFocusRef.current === key) return;
    prevFocusRef.current = key;
    const timer = window.setTimeout(() => {
      setCenter(focusCenter);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [focusCenter, value]);

  const centerWorld = useMemo(
    () => latLngToWorldPixel(center.latitude, center.longitude, zoom, TILE_SIZE),
    [center.latitude, center.longitude, zoom]
  );

  // Compute visible OSM tiles
  const tiles = useMemo(() => {
    const halfW = size.width / 2;
    const halfH = size.height / 2;
    const minTileX = Math.floor((centerWorld.x - halfW) / TILE_SIZE);
    const maxTileX = Math.floor((centerWorld.x + halfW) / TILE_SIZE);
    const minTileY = Math.floor((centerWorld.y - halfH) / TILE_SIZE);
    const maxTileY = Math.floor((centerWorld.y + halfH) / TILE_SIZE);
    const maxIndex = Math.pow(2, zoom);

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
          key: `${zoom}-${tx}-${ty}`,
          url: `https://tile.openstreetmap.org/${zoom}/${wrappedX}/${ty}.png`,
          left: tx * TILE_SIZE - (centerWorld.x - halfW),
          top: ty * TILE_SIZE - (centerWorld.y - halfH),
        });
      }
    }
    return list;
  }, [centerWorld.x, centerWorld.y, size.width, size.height, zoom]);

  // Pin screen position
  const markerPos = useMemo(() => {
    if (!value) return null;
    const markerWorld = latLngToWorldPixel(value.latitude, value.longitude, zoom, TILE_SIZE);
    return {
      left: markerWorld.x - (centerWorld.x - size.width / 2),
      top: markerWorld.y - (centerWorld.y - size.height / 2),
    };
  }, [value, zoom, centerWorld.x, centerWorld.y, size.width, size.height]);

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("button")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startCenterPx: centerWorld,
      moved: false,
    };
    setIsDragging(true);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      drag.moved = true;
    }
    if (!drag.moved) return;

    const nextWorldX = drag.startCenterPx.x - dx;
    const nextWorldY = drag.startCenterPx.y - dy;
    setCenter(worldPixelToLatLng(nextWorldX, nextWorldY, zoom, TILE_SIZE));
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    dragStateRef.current = null;
    setIsDragging(false);

    // If it was a click/tap (not a drag), drop the pin at that coordinate
    if (!drag.moved && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const clickX = event.clientX - rect.left;
      const clickY = event.clientY - rect.top;
      const worldX = centerWorld.x - size.width / 2 + clickX;
      const worldY = centerWorld.y - size.height / 2 + clickY;
      const coords = worldPixelToLatLng(worldX, worldY, zoom, TILE_SIZE);
      setGeoError(null);
      onChange(coords);
    }
  }

  function handleUseCurrentLocation() {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      setGeoError("Browser Anda tidak mendukung fitur deteksi lokasi GPS.");
      return;
    }

    setGeoLoading(true);
    setGeoError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords: Coordinates = {
          latitude: roundCoordinate(position.coords.latitude),
          longitude: roundCoordinate(position.coords.longitude),
        };
        setCenter(coords);
        setZoom(16);
        onChange(coords);
        setGeoLoading(false);
      },
      (err) => {
        setGeoLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setGeoError(
            "Izin lokasi ditolak. Anda tetap dapat mengklik langsung pada peta untuk menentukan titik."
          );
        } else {
          setGeoError(
            "Lokasi GPS belum dapat dideteksi. Silakan klik langsung pada peta untuk menandai titik."
          );
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }

  function handleResetCenter() {
    setCenter(value ?? focusCenter ?? BANDAR_LAMPUNG_CENTER);
    setZoom(value ? 16 : DEFAULT_ZOOM);
  }

  return (
    <div className="space-y-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-medium text-batu sm:text-[13px]">
          Klik pada peta atau gunakan GPS untuk menandai titik kerusakan secara tepat.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleUseCurrentLocation}
            isLoading={geoLoading}
          >
            {geoLoading ? (
              <>
                <Loader2 size={14} strokeWidth={2} aria-hidden="true" className="animate-spin" />
                <span>Mendeteksi…</span>
              </>
            ) : (
              <>
                <Crosshair size={14} strokeWidth={2} aria-hidden="true" />
                <span>Gunakan Lokasi Saya</span>
              </>
            )}
          </Button>
          {value ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                onChange(null);
                setGeoError(null);
              }}
              className="text-merah-rambu hover:bg-merah-rambu-bg hover:text-merah-rambu"
            >
              <Trash2 size={14} strokeWidth={2} aria-hidden="true" />
              <span>Hapus Titik</span>
            </Button>
          ) : null}
        </div>
      </div>

      {geoError ? (
        <p
          role="alert"
          className="rounded-[8px] border border-kuning-border bg-kuning-muda px-3 py-2 text-xs font-medium text-amber-950"
        >
          {geoError}
        </p>
      ) : null}

      {/* Interactive Map Viewport */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="application"
        aria-label="Peta interaktif pemilihan titik koordinat lokasi laporan"
        className={[
          "relative h-[300px] w-full overflow-hidden rounded-[10px] border border-border-input bg-[#EAEFED] select-none touch-none sm:h-[340px]",
          isDragging ? "cursor-grabbing" : "cursor-crosshair",
        ].join(" ")}
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(6,95,70,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(6,95,70,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      >
        {/* OSM Tile Layer */}
        {tiles.map((tile) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={tile.key}
            src={tile.url}
            alt=""
            width={TILE_SIZE}
            height={TILE_SIZE}
            draggable={false}
            className="pointer-events-none absolute max-w-none opacity-100"
            style={{
              left: `${tile.left}px`,
              top: `${tile.top}px`,
              width: `${TILE_SIZE}px`,
              height: `${TILE_SIZE}px`,
            }}
          />
        ))}

        {/* Dropped Pin Marker */}
        {markerPos ? (
          <div
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full"
            style={{
              left: `${markerPos.left}px`,
              top: `${markerPos.top}px`,
            }}
          >
            <div className="relative flex flex-col items-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-white bg-hijau-rambu text-white shadow-[0_6px_18px_rgba(6,95,70,0.45)]">
                <MapPin size={19} strokeWidth={2.25} aria-hidden="true" />
              </span>
              <span className="h-2.5 w-2.5 -mt-1 rotate-45 bg-hijau-rambu border-r-2 border-b-2 border-white" />
              <span className="mt-1 h-1.5 w-5 rounded-full bg-aspal/25 blur-[1px]" />
            </div>
          </div>
        ) : (
          <div className="pointer-events-none absolute inset-x-0 top-3 z-20 flex justify-center px-3">
            <span className="rounded-full border border-garis bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-aspal shadow-sm backdrop-blur-sm">
              Klik pada peta untuk menandai titik lokasi
            </span>
          </div>
        )}

        {/* Map Zoom & Recenter Controls */}
        <div className="absolute right-3 top-3 z-30 flex flex-col overflow-hidden rounded-[8px] border border-garis bg-white shadow-sm">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + 1))}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Perbesar peta"
            className="flex h-9 w-9 items-center justify-center border-b border-garis text-aspal transition-colors hover:bg-permukaan disabled:opacity-40 cursor-pointer"
          >
            <Plus size={16} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - 1))}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Perkecil peta"
            className="flex h-9 w-9 items-center justify-center border-b border-garis text-aspal transition-colors hover:bg-permukaan disabled:opacity-40 cursor-pointer"
          >
            <Minus size={16} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleResetCenter}
            aria-label="Pusatkan kembali peta"
            className="flex h-9 w-9 items-center justify-center text-aspal transition-colors hover:bg-permukaan cursor-pointer"
          >
            <RotateCcw size={15} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        {/* Attribution */}
        <div className="pointer-events-auto absolute bottom-1.5 right-2 z-20 rounded bg-white/85 px-1.5 py-0.5 text-[10px] text-batu backdrop-blur-xs">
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

      {/* Selected Coordinates Readout */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-garis bg-permukaan/70 px-3.5 py-2.5 text-xs sm:text-[13px]">
        <div className="flex items-center gap-2 text-batu">
          <MapPin
            size={15}
            strokeWidth={2}
            aria-hidden="true"
            className={value ? "text-hijau-rambu" : "text-tiang"}
          />
          <span className="font-medium">Titik Koordinat:</span>
          {value ? (
            <span className="font-mono font-semibold text-aspal tabular-nums">
              {formatCoordinates(value.latitude, value.longitude)}
            </span>
          ) : (
            <span className="text-tiang">Belum ditandai (opsional)</span>
          )}
        </div>
        {value ? (
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
            Terpilih
          </span>
        ) : null}
      </div>
    </div>
  );
}
