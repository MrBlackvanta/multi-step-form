"use client";

import { steps } from "@/data";
import { pushStep, useStep } from "@/lib";
import { useEffect, useRef } from "react";
import StepList from "./step-list";
import StepNav from "./step-nav";

const LAST_STEP = steps.length - 1;

export default function SignUpForm() {
  const step = useStep();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const announcedStep = useRef(step);
  const { title, intro } = steps[step];

  useEffect(() => {
    if (announcedStep.current === step) return;

    announcedStep.current = step;
    headingRef.current?.focus();
  }, [step]);

  function submitStep() {
    if (step < LAST_STEP) pushStep(step + 1);
  }

  return (
    <div className="flex grow flex-col lg:min-h-150 lg:w-235 lg:grow-0 lg:flex-row lg:rounded-card lg:v-card lg:p-4">
      <StepList currentStep={step} />
      <form
        action={submitStep}
        aria-labelledby="step-title"
        className="flex grow flex-col sm:max-lg:mx-auto sm:max-lg:-mt-18.25 sm:max-lg:min-h-135 sm:max-lg:w-132.5 sm:max-lg:grow-0 sm:max-lg:rounded-panel sm:max-lg:v-card sm:max-lg:p-10 sm:max-lg:pb-8 lg:ml-25 lg:w-112.5 lg:grow-0 lg:pt-10 lg:pb-4"
      >
        <div className="max-sm:mx-auto max-sm:-mt-18.25 max-sm:mb-6 max-sm:w-[calc(100%-2rem)] max-sm:max-w-132.5 max-sm:rounded-panel max-sm:v-card max-sm:px-6 max-sm:py-8">
          <h1
            ref={headingRef}
            id="step-title"
            tabIndex={-1}
            className="scroll-mt-40 text-heading-sm focus-visible:outline-transparent sm:text-heading"
          >
            {title}
          </h1>
          <p className="mt-2.25 text-cool-gray sm:mt-2.75">{intro}</p>
        </div>
        <StepNav isFirstStep={step === 0} isLastStep={step === LAST_STEP} />
      </form>
    </div>
  );
}
