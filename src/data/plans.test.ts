import { describe, expect, it } from "vite-plus/test";
import { plans } from "./plans";

describe("plans", () => {
  it.each(plans)(
    "gives $name two months free when paid yearly",
    ({ price }) => {
      expect(price.yearly).toBe(price.monthly * 10);
    },
  );
});
