import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import NotFound, { metadata } from "./not-found";

describe("NotFound", () => {
  it("names the problem as the only heading, inside the main landmark", () => {
    render(<NotFound />);

    const headings = screen.getAllByRole("heading");

    expect(headings).toHaveLength(1);
    expect(headings[0].tagName).toBe("H1");
    expect(headings[0]).toHaveTextContent("Page not found");
    expect(screen.getByRole("main")).toContainElement(headings[0]);
  });

  it("offers exactly one way out, a real link to the form", () => {
    render(<NotFound />);

    const link = screen.getByRole("link");

    expect(link).toHaveAccessibleName("Back to the form");
    expect(link).toHaveAttribute("href", "/");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("carries its own title and claims no canonical address", () => {
    expect(metadata.title).toBe("Lorem Gaming | Page not found");
    expect(metadata.alternates).toEqual({ canonical: null });
  });
});
