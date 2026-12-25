import { describe, expect, it } from "vite-plus/test";
import { totalPrice } from "./total-price";

const plan = { price: { monthly: 9, yearly: 90 } };
const small = { price: { monthly: 1, yearly: 10 } };
const large = { price: { monthly: 2, yearly: 20 } };

describe("totalPrice", () => {
  it.each([
    ["a plan alone", [plan], "monthly", 9],
    ["a plan with add-ons", [plan, small, large], "monthly", 12],
    ["the same order paid yearly", [plan, small, large], "yearly", 120],
    ["nothing at all", [], "monthly", 0],
  ] as const)("adds up %s", (_, items, billing, total) => {
    expect(totalPrice([...items], billing)).toBe(total);
  });
});
