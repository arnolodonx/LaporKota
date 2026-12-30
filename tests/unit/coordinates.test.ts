import { describe, expect, it } from "vitest";
import {
  BANDAR_LAMPUNG_CENTER,
  formatCoordinates,
  getGoogleMapsUrl,
  getOpenStreetMapUrl,
  hasValidCoordinates,
  KECAMATAN_CENTERS,
  latLngToWorldPixel,
  worldPixelToLatLng,
} from "@/lib/coordinates";
import { BANDAR_LAMPUNG_KECAMATAN } from "@/lib/constants";

describe("lib/coordinates — helper koordinat dan proyeksi Web Mercator", () => {
  it("memiliki titik tengah untuk seluruh 20 kecamatan di Bandar Lampung", () => {
    for (const kec of BANDAR_LAMPUNG_KECAMATAN) {
      const center = KECAMATAN_CENTERS[kec];
      expect(center).toBeDefined();
      expect(hasValidCoordinates(center.latitude, center.longitude)).toBe(true);
    }
  });

  it("memvalidasi rentang koordinat dengan benar", () => {
    expect(hasValidCoordinates(-5.39714, 105.26679)).toBe(true);
    expect(hasValidCoordinates(null, null)).toBe(false);
    expect(hasValidCoordinates(undefined, 105.26)).toBe(false);
    expect(hasValidCoordinates(95, 105)).toBe(false);
    expect(hasValidCoordinates(-5, 190)).toBe(false);
  });

  it("memformat koordinat dan membuat URL peta eksternal dengan akurat", () => {
    expect(formatCoordinates(-5.39714, 105.26679)).toBe("-5.397140, 105.266790");
    expect(getGoogleMapsUrl(-5.39714, 105.26679)).toContain("google.com/maps");
    expect(getOpenStreetMapUrl(-5.39714, 105.26679)).toContain("openstreetmap.org");
  });

  it("melakukan konversi bolak-balik lat/lng ke pixel Web Mercator secara presisi", () => {
    const px = latLngToWorldPixel(
      BANDAR_LAMPUNG_CENTER.latitude,
      BANDAR_LAMPUNG_CENTER.longitude,
      15
    );
    const back = worldPixelToLatLng(px.x, px.y, 15);
    expect(Math.abs(back.latitude - BANDAR_LAMPUNG_CENTER.latitude)).toBeLessThan(0.0001);
    expect(Math.abs(back.longitude - BANDAR_LAMPUNG_CENTER.longitude)).toBeLessThan(0.0001);
  });
});
