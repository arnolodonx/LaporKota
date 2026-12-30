import { describe, expect, it } from "vitest";
import { escapeCsvCell } from "@/lib/admin-insights";

describe("lib/admin-insights — keamanan export CSV", () => {
  it("menetralkan formula injection dan meng-escape tanda kutip ganda", () => {
    expect(escapeCsvCell('=CMD("calc")')).toBe('"\'=CMD(""calc"")"');
    expect(escapeCsvCell("+1+1")).toBe('"\'+1+1"');
    expect(escapeCsvCell("-2+3")).toBe('"\'-2+3"');
    expect(escapeCsvCell("@SUM(A1)")).toBe('"\'@SUM(A1)"');
    expect(escapeCsvCell("Jalan berlubang")).toBe('"Jalan berlubang"');
    expect(escapeCsvCell(null)).toBe('""');
  });
});
