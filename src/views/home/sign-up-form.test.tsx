import { pushStep } from "@/lib";
import {
  removeViewTransitions,
  stubViewTransitions,
} from "@/test/view-transitions";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";
import SignUpForm from "./sign-up-form";

const heading = (name: string) =>
  screen.findByRole("heading", { level: 1, name });

const currentStep = () =>
  within(screen.getByRole("list", { name: "Progress" }))
    .getAllByRole("listitem")
    .filter((item) => item.getAttribute("aria-current") === "step")
    .map((item) => item.textContent);

async function openStep(count: number) {
  const user = userEvent.setup();
  render(<SignUpForm />);

  if (count > 1) {
    await user.type(screen.getByLabelText("Name"), "Ada Lovelace");
    await user.type(screen.getByLabelText("Email Address"), "ada@lorem.com");
    await user.type(screen.getByLabelText("Phone Number"), "+1 234 567 890");
  }

  for (let step = 1; step < count; step++) {
    if (step === 2) await user.click(screen.getByLabelText(/^Arcade/));
    await user.click(screen.getByRole("button", { name: "Next Step" }));
  }

  return user;
}

beforeEach(() => window.history.replaceState(null, ""));
afterEach(removeViewTransitions);

describe("SignUpForm", () => {
  it("opens on the first step with nothing to go back to", async () => {
    await openStep(1);

    expect(await heading("Personal info")).toBeInTheDocument();
    expect(currentStep()).toEqual(["1Step 1Your info"]);
    expect(
      screen.queryByRole("button", { name: "Go Back" }),
    ).not.toBeInTheDocument();
  });

  it("leaves focus alone when the page first opens", async () => {
    await openStep(1);

    expect(document.body).toHaveFocus();
  });

  it.each([
    [2, "Select your plan", "2Step 2Select plan"],
    [3, "Pick add-ons", "3Step 3Add-ons"],
    [4, "Finishing up", "4Step 4Summary"],
  ])("moves to step %i and focuses its heading", async (step, title, mark) => {
    await openStep(step);

    expect(await heading(title)).toHaveFocus();
    expect(currentStep()).toEqual([mark]);
    expect(screen.getByRole("form", { name: title })).toBeInTheDocument();
  });

  it("asks for confirmation on the last step only", async () => {
    const user = await openStep(3);

    expect(
      screen.queryByRole("button", { name: "Confirm" }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Next Step" }));

    expect(screen.getByRole("button", { name: "Confirm" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Next Step" }),
    ).not.toBeInTheDocument();
  });

  it("goes back one step and focuses its heading", async () => {
    const user = await openStep(3);

    await user.click(screen.getByRole("button", { name: "Go Back" }));

    expect(await heading("Select your plan")).toHaveFocus();
  });

  it.each([
    ["Next Step", "Finishing up"],
    ["Go Back", "Select your plan"],
  ])(
    "ignores the second half of a double-click on %s",
    async (name, destination) => {
      await openStep(3);
      await heading("Pick add-ons");
      const button = screen.getByRole("button", { name });

      fireEvent.click(button, { detail: 2 });
      await act(() => new Promise((resolve) => setTimeout(resolve, 50)));

      expect(await heading("Pick add-ons")).toBeInTheDocument();

      fireEvent.click(button, { detail: 1 });

      expect(await heading(destination)).toBeInTheDocument();
    },
  );

  it("follows the browser's own Back and Forward buttons", async () => {
    await openStep(3);

    window.history.back();
    expect(await heading("Select your plan")).toHaveFocus();

    window.history.forward();
    expect(await heading("Pick add-ons")).toHaveFocus();
  });

  it.each([
    ["an earlier page load", { step: 2, pageLoad: performance.timeOrigin - 1 }],
    ["something else entirely", "not a step"],
    ["an entry with no page load", { step: 2 }],
  ])("starts over when the history entry holds %s", async (_, state) => {
    window.history.replaceState(state, "");

    await openStep(1);

    expect(await heading("Personal info")).toBeInTheDocument();
  });

  it("adds one history entry when Next Step fires twice mid-transition", async () => {
    const user = await openStep(3);
    const pushed = vi.spyOn(window.history, "pushState");
    const { runNextUpdate } = stubViewTransitions();
    const next = screen.getByRole("button", { name: "Next Step" });

    next.focus();
    await user.keyboard("{Enter}{Enter}");
    runNextUpdate();

    expect(await heading("Finishing up")).toHaveFocus();
    expect(pushed).toHaveBeenCalledOnce();
  });

  it("confirms once when Confirm fires twice mid-transition", async () => {
    const user = await openStep(4);
    const travelled = vi.spyOn(window.history, "go");
    const { start, runNextUpdate } = stubViewTransitions();

    screen.getByRole("button", { name: "Confirm" }).focus();
    await user.keyboard("{Enter}{Enter}");
    runNextUpdate();

    expect(await heading("Thank you!")).toHaveFocus();
    expect(travelled).toHaveBeenCalledOnce();
    expect(start).toHaveBeenCalledOnce();
  });

  it("stops listening for history changes once it unmounts", () => {
    const added = vi.spyOn(window, "addEventListener");
    const removed = vi.spyOn(window, "removeEventListener");
    const popstateHandlers = (spy: typeof added | typeof removed) =>
      spy.mock.calls
        .filter(([type]) => type === "popstate")
        .map(([, handler]) => handler);

    const { unmount } = render(<SignUpForm />);
    act(() => pushStep(1));
    unmount();

    expect(popstateHandlers(added)).toHaveLength(1);
    expect(popstateHandlers(removed)).toEqual(popstateHandlers(added));
  });
});
