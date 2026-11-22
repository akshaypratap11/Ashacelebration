import { describe, it, expect } from "vitest";
import { parseDay, fmtDay, todayIST } from "./dates";

describe("dates utilities", () => {
  it("parseDay correctly parses valid YYYY-MM-DD into UTC Date", () => {
    const d = parseDay("2027-02-14");
    expect(d.toISOString()).toBe("2027-02-14T00:00:00.000Z");
    expect(d.getUTCFullYear()).toBe(2027);
    expect(d.getUTCMonth()).toBe(1); // 0-indexed: Feb = 1
    expect(d.getUTCDate()).toBe(14);
  });

  it("parseDay throws on invalid format or non-dates", () => {
    expect(() => parseDay("2027/02/14")).toThrow();
    expect(() => parseDay("14-02-2027")).toThrow();
    expect(() => parseDay("invalid-date")).toThrow();
    expect(() => parseDay("")).toThrow();
  });

  it("fmtDay formats Date object back to YYYY-MM-DD", () => {
    const d = new Date("2027-11-25T00:00:00.000Z");
    expect(fmtDay(d)).toBe("2027-11-25");
  });

  it("todayIST returns valid YYYY-MM-DD format for IST time", () => {
    const ist = todayIST();
    expect(ist).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
