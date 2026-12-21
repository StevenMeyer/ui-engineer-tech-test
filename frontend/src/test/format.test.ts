import { describe, it, expect } from "vitest";
import { formatNotional, formatDate, formatDateTime } from "@/lib/format";

describe("formatNotional", () => {
  it("formats with thousands separators and a trailing currency code", () => {
    expect(formatNotional("USD")(1_250_000)).toBe("1,250,000 USD");
  });

  it("rounds to whole units", () => {
    expect(formatNotional("JPY")(1_234.6)).toBe("1,235 JPY");
  });

  it("handles unknown currency codes gracefully", () => {
    expect(formatNotional("XYZ")(5_000)).toBe("5,000 XYZ");
  });

  it("falls back to plain number formatting for malformed codes", () => {
    expect(formatNotional("NOT-A-CODE")(5_000)).toBe("5,000 NOT-A-CODE");
  });
});

describe("formatDate", () => {
  it("renders an ISO date in a human-readable form", () => {
    const result = formatDate("2026-02-12");
    expect(result).toMatch(/12 Feb 2026/);
  });

  it("renders an em-dash for nullish input", () => {
    expect(formatDate(null)).toBe("—");
    expect(formatDate(undefined)).toBe("—");
  });
});

describe("formatDateTime", () => {
  it("renders an em-dash for null input", () => {
    expect(formatDateTime(null)).toBe("—");
  });
});
