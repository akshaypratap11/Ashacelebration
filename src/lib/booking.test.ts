import { describe, it, expect } from "vitest";
import { Slot } from "@prisma/client";
import { conflicts } from "./booking";

describe("booking conflict rules", () => {
  it("FULL_DAY clashes with DAY, NIGHT, and FULL_DAY", () => {
    const c = conflicts(Slot.FULL_DAY);
    expect(c).toContain(Slot.DAY);
    expect(c).toContain(Slot.NIGHT);
    expect(c).toContain(Slot.FULL_DAY);
    expect(c.length).toBe(3);
  });

  it("DAY clashes with DAY and FULL_DAY", () => {
    const c = conflicts(Slot.DAY);
    expect(c).toContain(Slot.DAY);
    expect(c).toContain(Slot.FULL_DAY);
    expect(c).not.toContain(Slot.NIGHT);
  });

  it("NIGHT clashes with NIGHT and FULL_DAY", () => {
    const c = conflicts(Slot.NIGHT);
    expect(c).toContain(Slot.NIGHT);
    expect(c).toContain(Slot.FULL_DAY);
    expect(c).not.toContain(Slot.DAY);
  });

  it("DAY and NIGHT do not clash with each other", () => {
    const dayConflicts = conflicts(Slot.DAY);
    const nightConflicts = conflicts(Slot.NIGHT);
    expect(dayConflicts.includes(Slot.NIGHT)).toBe(false);
    expect(nightConflicts.includes(Slot.DAY)).toBe(false);
  });
});
