import { describe, expect, it } from "vitest";

import { getOpenStatus } from "@/lib/hours";

// Istanbul is UTC+3 all year.
describe("opening hours", () => {
  it("is open at 1:00 AM Saturday because Friday runs until 2:00 AM", () => {
    expect(getOpenStatus(new Date("2026-12-11T22:00:00Z"))).toEqual({
      isOpen: true,
      closesAt: 120,
      day: 6,
    });
  });

  it("is closed at 1:45 AM Monday (Sunday closes 1:30 AM) and opens at 12:00 PM", () => {
    expect(getOpenStatus(new Date("2026-12-13T22:45:00Z"))).toEqual({
      isOpen: false,
      opensAt: 720,
      day: 1,
    });
  });

  it("opens Wednesday at 10:20 AM, not before", () => {
    expect(getOpenStatus(new Date("2026-12-09T07:10:00Z"))).toMatchObject({
      isOpen: false,
      opensAt: 620,
    });
    expect(getOpenStatus(new Date("2026-12-09T07:20:00Z"))).toMatchObject({
      isOpen: true,
      closesAt: 120,
    });
  });

  it("is open Tuesday 10:00 AM until 1:30 AM", () => {
    expect(getOpenStatus(new Date("2026-12-08T07:00:00Z"))).toMatchObject({
      isOpen: true,
      closesAt: 90,
    });
  });
});
