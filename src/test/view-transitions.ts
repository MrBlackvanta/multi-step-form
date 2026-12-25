import { act } from "@testing-library/react";
import { vi } from "vite-plus/test";

type StubOptions = { reducedMotion?: boolean; ready?: Promise<void> };

export function stubViewTransitions({
  reducedMotion = false,
  ready = Promise.resolve(),
}: StubOptions = {}) {
  const pendingUpdates: (() => void)[] = [];
  const start = vi.fn((update: () => void) => {
    pendingUpdates.push(update);
    return { ready };
  });

  vi.stubGlobal("matchMedia", () => ({ matches: reducedMotion }));
  Object.defineProperty(document, "startViewTransition", {
    value: start,
    configurable: true,
  });

  return {
    start,
    runNextUpdate: () => act(() => pendingUpdates.shift()?.()),
  };
}

export function removeViewTransitions() {
  vi.unstubAllGlobals();
  Reflect.deleteProperty(document, "startViewTransition");
  delete document.documentElement.dataset.leaving;
  delete document.documentElement.dataset.direction;
}
