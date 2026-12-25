import { render } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import CountingPrice from "./counting-price";

describe("CountingPrice", () => {
  it("reads the final price out and hides the moving digits", () => {
    const { container } = render(
      <CountingPrice amount={120} billing="yearly" startsAtZero />,
    );

    expect(container.querySelector(".sr-only")).toHaveTextContent("$120/yr");
    expect(container.querySelector("[aria-hidden=true]")).toHaveTextContent(
      "$/yr",
    );
  });

  it("counts to the new amount in the same element", () => {
    const { container, rerender } = render(
      <CountingPrice amount={9} billing="monthly" />,
    );
    const digits = container.querySelector<HTMLElement>(".v-count");

    rerender(<CountingPrice amount={90} billing="yearly" />);

    expect(container.querySelector(".v-count")).toBe(digits);
    expect(digits?.style.getPropertyValue("--count")).toBe("90");
    expect(digits).not.toHaveAttribute("data-starts-at-zero");
  });
});
