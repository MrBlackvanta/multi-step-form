import { useSyncExternalStore } from "react";

type StepEntry = { step: number; pageLoad: number };

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

function readStep() {
  const entry: Partial<StepEntry> | null = window.history.state;
  const isFromThisPageLoad = entry?.pageLoad === performance.timeOrigin;

  return isFromThisPageLoad ? (entry?.step ?? 0) : 0;
}

export function pushStep(step: number) {
  if (step === readStep()) return;

  const entry: StepEntry = { step, pageLoad: performance.timeOrigin };

  window.history.pushState(entry, "");
  listeners.forEach((notify) => notify());
}

export function returnToStep(step: number) {
  window.history.go(step - readStep());
}

export function useStep() {
  return useSyncExternalStore(subscribe, readStep, () => 0);
}
