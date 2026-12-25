import { describe, expect, it } from "vite-plus/test";
import { addOns } from "./add-ons";

describe("add-ons", () => {
  it.each(addOns)(
    "gives $name two months free when paid yearly",
    ({ price }) => {
      expect(price.yearly).toBe(price.monthly * 10);
    },
  );
});
