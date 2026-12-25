import {
  removeViewTransitions,
  stubViewTransitions,
} from "@/test/view-transitions";
import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { useShownStep } from "./step-transition";

const rootData = () =>
  Object.fromEntries(Object.entries(document.documentElement.dataset));

const showStep = (step: number) =>
  renderHook((current: number) => useShownStep(current), {
    initialProps: step,
  });

afterEach(removeViewTransitions);

describe("useShownStep", () => {
  it("does not animate the step the page opens on", () => {
    const { start } = stubViewTransitions();

    const { result } = showStep(2);

    expect(result.current).toBe(2);
    expect(start).not.toHaveBeenCalled();
    expect(rootData()).toEqual({});
  });

  it.each([
    ["forward", 1, 2],
    ["back", 2, 1],
  ])("captures the leaving step, then moves %s", (direction, from, to) => {
    const { start, runNextUpdate } = stubViewTransitions();
    const { result, rerender } = showStep(from);

    rerender(to);

    expect(start).toHaveBeenCalledOnce();
    expect(result.current).toBe(from);
    expect(rootData()).toEqual({ leaving: "" });

    runNextUpdate();

    expect(result.current).toBe(to);
    expect(rootData()).toEqual({ direction });
  });

  it("drops a step that changed again before it was shown", () => {
    const { runNextUpdate } = stubViewTransitions();
    const { result, rerender } = showStep(0);

    rerender(1);
    rerender(2);
    runNextUpdate();

    expect(result.current).toBe(0);

    runNextUpdate();

    expect(result.current).toBe(2);
  });

  it("stays put when the step returns before the change was shown", () => {
    const { start, runNextUpdate } = stubViewTransitions();
    const { result, rerender } = showStep(1);

    rerender(2);
    rerender(1);
    runNextUpdate();

    expect(result.current).toBe(1);
    expect(start).toHaveBeenCalledOnce();
  });

  it("swallows the rejection of a transition the browser skips", async () => {
    const ready = Promise.reject(new Error("skipped"));
    const { runNextUpdate } = stubViewTransitions({ ready });
    const { result, rerender } = showStep(0);

    rerender(1);
    runNextUpdate();
    await new Promise((resolve) => setTimeout(resolve));

    expect(result.current).toBe(1);
  });

  it.each([
    [
      "motion is reduced",
      () => stubViewTransitions({ reducedMotion: true }).start,
    ],
    [
      "the page is scrolled",
      () => {
        vi.spyOn(window, "scrollY", "get").mockReturnValue(40);
        return stubViewTransitions().start;
      },
    ],
    ["the browser has no view transitions", () => vi.fn()],
  ])("changes the step at once when %s", (_, setUp) => {
    const start = setUp();
    const { result, rerender } = showStep(0);

    rerender(1);

    expect(result.current).toBe(1);
    expect(start).not.toHaveBeenCalled();
    expect(rootData()).toEqual({ direction: "forward" });
  });
});
