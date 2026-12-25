import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vite-plus/test";
import SignUpForm from "./sign-up-form";

const REQUIRED = "This field is required";
const FIELDS = ["Name", "Email Address", "Phone Number"] as const;

const field = (label: (typeof FIELDS)[number]) =>
  screen.getByRole("textbox", { name: label });

const next = () => screen.getByRole("button", { name: "Next Step" });

function setup() {
  render(<SignUpForm />);
  return userEvent.setup();
}

async function fill(
  user: ReturnType<typeof userEvent.setup>,
  { name = "Ada Lovelace", email = "ada@lorem.com", phone = "+1 234 567 890" },
) {
  if (name) await user.type(field("Name"), name);
  if (email) await user.type(field("Email Address"), email);
  if (phone) await user.type(field("Phone Number"), phone);
}

beforeEach(() => window.history.replaceState(null, ""));

describe("PersonalInfo", () => {
  it("shows no errors before the first submit", async () => {
    const user = setup();

    await user.type(field("Name"), "A");
    await user.tab();

    expect(screen.queryByText(REQUIRED)).not.toBeInTheDocument();
    FIELDS.forEach((label) =>
      expect(field(label)).toHaveAttribute("aria-invalid", "false"),
    );
  });

  it("lets the browser fill in all three fields", () => {
    setup();

    expect(field("Name")).toHaveAttribute("autocomplete", "name");
    expect(field("Email Address")).toHaveAttribute("autocomplete", "email");
    expect(field("Phone Number")).toHaveAttribute("autocomplete", "tel");
  });

  it("describes every missing field and stays on the step", async () => {
    const user = setup();

    await user.click(next());

    FIELDS.forEach((label) => {
      expect(field(label)).toHaveAttribute("aria-invalid", "true");
      expect(field(label)).toHaveAccessibleDescription(REQUIRED);
    });
    expect(
      screen.getByRole("heading", { name: "Personal info" }),
    ).toBeInTheDocument();
  });

  it.each([
    ["Name", { name: "" }],
    ["Email Address", { email: "ada@" }],
    ["Phone Number", { phone: "" }],
    ["Email Address", { email: "", phone: "" }],
  ] as const)(
    "focuses %s when it is the first mistake",
    async (label, gaps) => {
      const user = setup();

      await fill(user, gaps);
      await user.click(next());

      expect(field(label)).toHaveFocus();
    },
  );

  it("names the problem with a malformed email", async () => {
    const user = setup();

    await fill(user, { email: "ada@lorem" });
    await user.click(next());

    expect(field("Email Address")).toHaveAccessibleDescription(
      "Enter a valid email",
    );
    expect(field("Name")).toHaveAttribute("aria-invalid", "false");
  });

  it("keeps what was typed after a failed submit", async () => {
    const user = setup();

    await fill(user, { email: "ada@" });
    await user.click(next());

    expect(field("Name")).toHaveValue("Ada Lovelace");
    expect(field("Email Address")).toHaveValue("ada@");
    expect(field("Phone Number")).toHaveValue("+1 234 567 890");
  });

  it("clears an error as soon as its field is fixed", async () => {
    const user = setup();

    await user.click(next());
    await user.type(field("Name"), "A");

    expect(field("Name")).toHaveAttribute("aria-invalid", "false");
    expect(screen.getAllByText(REQUIRED)).toHaveLength(2);
  });

  it("moves on when Enter submits complete details", async () => {
    const user = setup();

    await fill(user, {});
    await user.keyboard("{Enter}");

    expect(
      await screen.findByRole("heading", { name: "Select your plan" }),
    ).toHaveFocus();
  });

  it("still holds the details after going back", async () => {
    const user = setup();

    await fill(user, {});
    await user.click(next());
    await user.click(await screen.findByRole("button", { name: "Go Back" }));

    const form = await screen.findByRole("form", { name: "Personal info" });

    expect(within(form).getByLabelText("Name")).toHaveValue("Ada Lovelace");
    expect(field("Email Address")).toHaveValue("ada@lorem.com");
    expect(field("Phone Number")).toHaveValue("+1 234 567 890");
  });

  it("does not let the browser's Forward button skip a mistake", async () => {
    const user = setup();

    await fill(user, {});
    await user.click(next());
    await user.click(await screen.findByRole("button", { name: "Go Back" }));
    await user.clear(await screen.findByLabelText("Name"));

    window.history.forward();
    await screen.findByRole("heading", { name: "Select your plan" });
    window.history.back();

    expect(await screen.findByLabelText("Name")).toHaveValue("Ada Lovelace");
  });
});
