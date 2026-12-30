import type { Kecamatan } from "./constants";

export interface Coordinates {
  latitude: number;
  longitude: number;
}

/** Pusat wilayah Kota Bandar Lampung */
export const BANDAR_LAMPUNG_CENTER: Coordinates = {
  latitude: -5.39714,
  longitude: 105.26679,
};

/** Titik tengah perkiraan 20 kecamatan di Bandar Lampung untuk mempermudah fokus peta */
export const KECAMATAN_CENTERS: Record<Kecamatan, Coordinates> = {
  "Bumi Waras": { latitude: -5.4426, longitude: 105.2727 },
  Enggal: { latitude: -5.4231, longitude: 105.2612 },
  Kedamaian: { latitude: -5.4051, longitude: 105.2797 },
  Kedaton: { latitude: -5.3837, longitude: 105.2587 },
  Kemiling: { latitude: -5.3879, longitude: 105.2178 },
  "Labuhan Ratu": { latitude: -5.3712, longitude: 105.2533 },
  Langkapura: { latitude: -5.3812, longitude: 105.2351 },
  Panjang: { latitude: -5.4697, longitude: 105.3183 },
  Rajabasa: { latitude: -5.3578, longitude: 105.2389 },
  Sukabumi: { latitude: -5.3961, longitude: 105.3082 },
  Sukarame: { latitude: -5.3782, longitude: 105.2943 },
  "Tanjung Karang Barat": { latitude: -5.4084, longitude: 105.2361 },
  "Tanjung Karang Pusat": { latitude: -5.4119, longitude: 105.2581 },
  "Tanjung Karang Timur": { latitude: -5.4089, longitude: 105.2712 },
  "Tanjung Senang": { latitude: -5.3607, longitude: 105.2785 },
  "Teluk Betung Barat": { latitude: -5.4449, longitude: 105.2422 },
  "Teluk Betung Selatan": { latitude: -5.4481, longitude: 105.2616 },
  "Teluk Betung Timur": { latitude: -5.4659, longitude: 105.2504 },
  "Teluk Betung Utara": { latitude: -5.4352, longitude: 105.2572 },
  "Way Halim": { latitude: -5.3863, longitude: 105.2756 },
};

export function hasValidCoordinates(
  latitude: number | null | undefined,
  longitude: number | null | undefined
): boolean {
  return (
    typeof latitude === "number" &&
    typeof longitude === "number" &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  );
}

export function formatCoordinates(latitude: number, longitude: number, decimals = 6): string {
  return `${latitude.toFixed(decimals)}, ${longitude.toFixed(decimals)}`;
}

export function getGoogleMapsUrl(latitude: number, longitude: number): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(`${latitude},${longitude}`)}`;
}

export function getOpenStreetMapUrl(latitude: number, longitude: number, zoom = 16): string {
  return `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=${zoom}/${latitude}/${longitude}`;
}

export function roundCoordinate(value: number): number {
  return Math.round(value * 1_000_000) / 1_000_000;
}

/** Konversi Web Mercator (lat/lng <-> world pixel pada zoom tertentu) */
export function latLngToWorldPixel(
  lat: number,
  lng: number,
  zoom: number,
  tileSize = 256
): { x: number; y: number } {
  const clampedLat = Math.max(-85.05112878, Math.min(85.05112878, lat));
  const scale = Math.pow(2, zoom) * tileSize;
  const x = ((lng + 180) / 360) * scale;
  const sinLat = Math.sin((clampedLat * Math.PI) / 180);
  const y = (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale;
  return { x, y };
}

export function worldPixelToLatLng(
  x: number,
  y: number,
  zoom: number,
  tileSize = 256
): Coordinates {
  const scale = Math.pow(2, zoom) * tileSize;
  const lng = (x / scale) * 360 - 180;
  const n = Math.PI - (2 * Math.PI * y) / scale;
  const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
  return {
    latitude: roundCoordinate(Math.max(-85.05112878, Math.min(85.05112878, lat))),
    longitude: roundCoordinate(Math.max(-180, Math.min(180, lng))),
  };
}
