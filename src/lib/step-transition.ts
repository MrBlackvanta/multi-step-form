import { useLayoutEffect, useState } from "react";
import { flushSync } from "react-dom";

function canCaptureLeavingStep() {
  const willScrollJump = window.scrollY > 0;

  return (
    "startViewTransition" in document &&
    !willScrollJump &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function transition(direction: "forward" | "back", update: () => void) {
  const { dataset } = document.documentElement;

  function showNextStep() {
    delete dataset.leaving;
    dataset.direction = direction;
    flushSync(update);
  }

  if (!canCaptureLeavingStep()) {
    dataset.direction = direction;
    update();
    return;
  }

  dataset.leaving = "";
  document.startViewTransition(showNextStep).ready.catch(() => undefined);
}

export function useShownStep(step: number) {
  const [shownStep, setShownStep] = useState(step);

  useLayoutEffect(() => {
    if (shownStep === step) return;

    let isOutdated = false;

    transition(step > shownStep ? "forward" : "back", () => {
      if (!isOutdated) setShownStep(step);
    });

    return () => {
      isOutdated = true;
    };
  }, [shownStep, step]);

  return shownStep;
}
