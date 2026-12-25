import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vite-plus/test";
import SignUpForm from "./sign-up-form";

const addOnBoxes = () =>
  within(screen.getByRole("group", { name: "Add-ons" })).getAllByRole(
    "checkbox",
  );
const addOn = (name: RegExp) =>
  within(screen.getByRole("group", { name: "Add-ons" })).getByRole("checkbox", {
    name,
  });
const next = () => screen.getByRole("button", { name: "Next Step" });
const goBack = () => screen.getByRole("button", { name: "Go Back" });
const heading = (name: string) => screen.findByRole("heading", { name });

async function setup(billing: "Monthly" | "Yearly" = "Monthly") {
  const user = userEvent.setup();
  render(<SignUpForm />);

  await user.type(screen.getByLabelText("Name"), "Ada Lovelace");
  await user.type(screen.getByLabelText("Email Address"), "ada@lorem.com");
  await user.type(screen.getByLabelText("Phone Number"), "+1 234 567 890");
  await user.click(next());
  await user.click(await screen.findByLabelText(/^Arcade/));
  await user.click(screen.getByLabelText(billing));
  await user.click(next());
  await heading("Pick add-ons");

  return user;
}

beforeEach(() => window.history.replaceState(null, ""));

describe("AddOnSelection", () => {
  it("offers three add-ons with none chosen", async () => {
    await setup();

    expect(addOnBoxes()).toHaveLength(3);
    addOnBoxes().forEach((box) => expect(box).not.toBeChecked());
  });

  it.each([
    [
      "Monthly",
      [
        /^Online service ?Access to multiplayer games ?\+\$1\/mo$/,
        /^Larger storage ?Extra 1TB of cloud save ?\+\$2\/mo$/,
        /^Customizable profile ?Custom theme on your profile ?\+\$2\/mo$/,
      ],
    ],
    [
      "Yearly",
      [
        /^Online service ?Access to multiplayer games ?\+\$10\/yr$/,
        /^Larger storage ?Extra 1TB of cloud save ?\+\$20\/yr$/,
        /^Customizable profile ?Custom theme on your profile ?\+\$20\/yr$/,
      ],
    ],
  ] as const)(
    "reads each add-on out with its %s price",
    async (billing, names) => {
      await setup(billing);

      addOnBoxes().forEach((box, index) =>
        expect(box).toHaveAccessibleName(names[index]),
      );
    },
  );

  it("adds and removes each add-on on its own", async () => {
    const user = await setup();

    await user.click(screen.getByText("Online service"));
    await user.click(screen.getByText("Custom theme on your profile"));

    expect(addOn(/^Online/)).toBeChecked();
    expect(addOn(/^Larger/)).not.toBeChecked();
    expect(addOn(/^Customizable/)).toBeChecked();

    await user.click(addOn(/^Online/));

    expect(addOn(/^Online/)).not.toBeChecked();
    expect(addOn(/^Customizable/)).toBeChecked();
  });

  it("holds the choices after moving on and coming back", async () => {
    const user = await setup();

    await user.click(addOn(/^Online/));
    await user.click(addOn(/^Larger/));
    await user.click(addOn(/^Online/));
    await user.click(addOn(/^Customizable/));
    await user.click(next());
    await heading("Finishing up");
    await user.click(goBack());
    await heading("Pick add-ons");

    expect(addOn(/^Online/)).not.toBeChecked();
    expect(addOn(/^Larger/)).toBeChecked();
    expect(addOn(/^Customizable/)).toBeChecked();
  });

  it("keeps the choices and reprices them when billing changes", async () => {
    const user = await setup();

    await user.click(addOn(/^Larger/));
    await user.click(goBack());
    await heading("Select your plan");
    await user.click(screen.getByLabelText("Yearly"));
    await user.click(next());
    await heading("Pick add-ons");

    expect(addOn(/^Larger/)).toBeChecked();
    expect(addOn(/^Larger/)).toHaveAccessibleName(/\+\$20\/yr$/);
    expect(addOn(/^Online/)).not.toBeChecked();
  });

  it("continues with no add-ons, since they are optional", async () => {
    const user = await setup();

    await user.click(next());

    expect(await heading("Finishing up")).toHaveFocus();
  });
});
