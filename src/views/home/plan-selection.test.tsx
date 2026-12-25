import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vite-plus/test";
import SignUpForm from "./sign-up-form";

const MISSING_PLAN = "Select a plan to continue";

const planGroup = () => screen.getByRole("group", { name: "Plan" });
const plan = (name: RegExp) => within(planGroup()).getByRole("radio", { name });
const billing = (name: "Monthly" | "Yearly") =>
  within(screen.getByRole("group", { name: "Billing" })).getByRole("radio", {
    name,
  });
const next = () => screen.getByRole("button", { name: "Next Step" });

async function setup() {
  const user = userEvent.setup();
  render(<SignUpForm />);

  await user.type(screen.getByLabelText("Name"), "Ada Lovelace");
  await user.type(screen.getByLabelText("Email Address"), "ada@lorem.com");
  await user.type(screen.getByLabelText("Phone Number"), "+1 234 567 890");
  await user.click(next());
  await screen.findByRole("heading", { name: "Select your plan" });

  return user;
}

beforeEach(() => window.history.replaceState(null, ""));

describe("PlanSelection", () => {
  it("opens on monthly billing with no plan chosen and no error", async () => {
    await setup();

    expect(within(planGroup()).getAllByRole("radio")).toHaveLength(3);
    within(planGroup())
      .getAllByRole("radio")
      .forEach((radio) => expect(radio).not.toBeChecked());
    expect(billing("Monthly")).toBeChecked();
    expect(screen.queryByText(MISSING_PLAN)).not.toBeInTheDocument();
  });

  it("reads each plan out with its price", async () => {
    await setup();

    expect(plan(/^Arcade/)).toHaveAccessibleName(/^Arcade ?\$9\/mo$/);
    expect(plan(/^Advanced/)).toHaveAccessibleName(/^Advanced ?\$12\/mo$/);
    expect(plan(/^Pro/)).toHaveAccessibleName(/^Pro ?\$15\/mo$/);
  });

  it("switches every plan to its yearly price and back", async () => {
    const user = await setup();

    await user.click(screen.getByText("Yearly"));

    expect(plan(/^Arcade/)).toHaveAccessibleName(
      /^Arcade ?\$90\/yr ?2 months free$/,
    );
    expect(plan(/^Pro/)).toHaveAccessibleName(
      /^Pro ?\$150\/yr ?2 months free$/,
    );

    await user.click(screen.getByText("Monthly"));

    expect(plan(/^Arcade/)).toHaveAccessibleName(/^Arcade ?\$9\/mo$/);
  });

  it("stays on the step and explains when no plan is chosen", async () => {
    const user = await setup();

    await user.click(next());

    expect(planGroup()).toHaveAccessibleDescription(MISSING_PLAN);
    expect(plan(/^Arcade/)).toHaveFocus();
    expect(plan(/^Arcade/)).not.toBeChecked();
    expect(
      screen.getByRole("heading", { name: "Select your plan" }),
    ).toBeInTheDocument();
  });

  it("clears the error once a plan is chosen", async () => {
    const user = await setup();

    await user.click(next());
    await user.click(plan(/^Pro/));

    expect(plan(/^Pro/)).toBeChecked();
    expect(screen.queryByText(MISSING_PLAN)).not.toBeInTheDocument();
    expect(planGroup()).not.toHaveAccessibleDescription();
  });

  it("keeps yearly billing selected after a failed submit", async () => {
    const user = await setup();

    await user.click(billing("Yearly"));
    await user.click(next());

    expect(await screen.findByText(MISSING_PLAN)).toBeInTheDocument();
    expect(billing("Yearly")).toBeChecked();
    expect(plan(/^Arcade/)).toHaveAccessibleName(
      /^Arcade ?\$90\/yr ?2 months free$/,
    );
  });

  it("keeps the plan when billing changes", async () => {
    const user = await setup();

    await user.click(plan(/^Advanced/));
    await user.click(billing("Yearly"));

    expect(plan(/^Advanced/)).toBeChecked();
  });

  it("holds both choices after going back a step and returning", async () => {
    const user = await setup();

    await user.click(plan(/^Advanced/));
    await user.click(billing("Yearly"));
    await user.click(screen.getByRole("button", { name: "Go Back" }));
    await screen.findByRole("heading", { name: "Personal info" });
    await user.click(next());
    await screen.findByRole("heading", { name: "Select your plan" });

    expect(plan(/^Advanced/)).toBeChecked();
    expect(billing("Yearly")).toBeChecked();
  });

  it("continues once a plan is chosen", async () => {
    const user = await setup();

    await user.click(plan(/^Arcade/));
    await user.click(next());

    expect(
      await screen.findByRole("heading", { name: "Pick add-ons" }),
    ).toHaveFocus();
  });
});
