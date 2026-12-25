import { describe, expect, it } from "vite-plus/test";
import { formatPrice } from "./format-price";

describe("formatPrice", () => {
  it.each([
    [9, "monthly", "$9/mo"],
    [90, "yearly", "$90/yr"],
    [0, "monthly", "$0/mo"],
  ] as const)("shows %i %s as %s", (amount, billing, text) => {
    expect(formatPrice(amount, billing)).toBe(text);
  });
});
