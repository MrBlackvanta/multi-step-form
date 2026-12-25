import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vite-plus/test";
import SignUpForm from "./sign-up-form";

type Order = {
  plan?: RegExp;
  billing?: "Monthly" | "Yearly";
  addOns?: RegExp[];
};

const heading = (name: string) =>
  screen.findByRole("heading", { level: 1, name });
const next = () => screen.getByRole("button", { name: "Next Step" });
const planCard = (name: RegExp) => screen.getByRole("radio", { name });
const change = () => screen.getByRole("button", { name: "Change plan" });
const confirm = () => screen.getByRole("button", { name: "Confirm" });
const orderText = () => screen.getByRole("form").textContent;
const addOnLines = () =>
  within(screen.getByRole("list", { name: "Add-ons" }))
    .getAllByRole("listitem")
    .map((item) => item.textContent);

async function setup({
  plan = /^Arcade/,
  billing = "Monthly",
  addOns = [],
}: Order = {}) {
  const user = userEvent.setup();
  render(<SignUpForm />);

  await user.type(screen.getByLabelText("Name"), "Ada Lovelace");
  await user.type(screen.getByLabelText("Email Address"), "ada@lorem.com");
  await user.type(screen.getByLabelText("Phone Number"), "+1 234 567 890");
  await user.click(next());
  await user.click(planCard(plan));
  await user.click(screen.getByLabelText(billing));
  await user.click(next());
  for (const addOn of addOns) await user.click(screen.getByLabelText(addOn));
  await user.click(next());
  await heading("Finishing up");

  return user;
}

beforeEach(() => window.history.replaceState(null, ""));

describe("Summary", () => {
  it("adds up a monthly order", async () => {
    await setup({ addOns: [/^Online/, /^Larger/] });

    expect(screen.getByText("Arcade (Monthly)")).toBeInTheDocument();
    expect(screen.getByText("$9/mo")).toBeInTheDocument();
    expect(addOnLines()).toEqual([
      "Online service+$1/mo",
      "Larger storage+$2/mo",
    ]);
    expect(orderText()).toContain("Total (per month)$12/mo");
  });

  it("adds up a yearly order", async () => {
    await setup({ plan: /^Pro/, billing: "Yearly", addOns: [/^Customizable/] });

    expect(screen.getByText("Pro (Yearly)")).toBeInTheDocument();
    expect(screen.getByText("$150/yr")).toBeInTheDocument();
    expect(addOnLines()).toEqual(["Customizable profile+$20/yr"]);
    expect(orderText()).toContain("Total (per year)$170/yr");
  });

  it("lists add-ons in their own order, not the order they were picked", async () => {
    await setup({ addOns: [/^Customizable/, /^Online/] });

    expect(addOnLines()).toEqual([
      "Online service+$1/mo",
      "Customizable profile+$2/mo",
    ]);
  });

  it("shows the plan alone when no add-ons were picked", async () => {
    await setup();

    expect(
      screen.queryByRole("list", { name: "Add-ons" }),
    ).not.toBeInTheDocument();
    expect(orderText()).toContain("Total (per month)$9/mo");
  });

  it("goes back to the plan step to change it, and updates the total", async () => {
    const user = await setup({ addOns: [/^Online/] });

    await user.click(change());

    expect(await heading("Select your plan")).toHaveFocus();
    expect(planCard(/^Arcade/)).toBeChecked();

    await user.click(planCard(/^Advanced/));
    await user.click(screen.getByLabelText("Yearly"));
    await user.click(next());
    await user.click(next());
    await heading("Finishing up");

    expect(screen.getByText("Advanced (Yearly)")).toBeInTheDocument();
    expect(orderText()).toContain("Total (per year)$130/yr");
  });

  it("keeps the plan when a double-click on Change lands on another card", async () => {
    const user = await setup({ plan: /^Pro/ });

    await user.click(change());
    await heading("Select your plan");
    fireEvent.click(planCard(/^Arcade/), { detail: 2 });

    expect(planCard(/^Pro/)).toBeChecked();

    await user.click(next());
    await user.click(next());
    await heading("Finishing up");

    expect(screen.getByText("Pro (Monthly)")).toBeInTheDocument();
  });

  it("ignores the second half of a double-click on Change", async () => {
    await setup();

    fireEvent.click(change(), { detail: 2 });
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(await heading("Finishing up")).toBeInTheDocument();
  });
});

describe("ThankYou", () => {
  const currentStep = () =>
    screen
      .getAllByRole("listitem")
      .find((item) => item.getAttribute("aria-current") === "step");

  it("replaces the form once the order is confirmed", async () => {
    const user = await setup();

    await user.click(confirm());

    expect(await heading("Thank you!")).toHaveFocus();
    expect(screen.getByText(/support@loremgaming\.com/)).toBeInTheDocument();
    expect(screen.queryByRole("form")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(currentStep()).toHaveTextContent("Summary");
  });

  it("returns to the first history entry, so Back leaves the form", async () => {
    window.history.replaceState({ entry: "first" }, "");
    const user = await setup();

    await user.click(confirm());
    await expect
      .poll(() => window.history.state as unknown)
      .toEqual({ entry: "first" });

    expect(await heading("Thank you!")).toBeInTheDocument();
  });

  it("cannot be confirmed again through the browser's Forward button", async () => {
    const user = await setup();

    await user.click(confirm());
    await expect.poll(() => window.history.state as unknown).toBeNull();
    window.history.forward();
    await expect.poll(() => window.history.state as unknown).not.toBeNull();

    expect(await heading("Thank you!")).toBeInTheDocument();
    expect(screen.queryByRole("form")).not.toBeInTheDocument();
  });
});
