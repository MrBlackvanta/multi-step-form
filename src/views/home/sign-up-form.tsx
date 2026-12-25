"use client";

import {
  addOns,
  plans,
  steps,
  type AddOnId,
  type Billing,
  type PlanId,
} from "@/data";
import { pushStep, returnToStep, useStep, type PersonalDetails } from "@/lib";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import AddOnSelection from "./add-on-selection";
import PersonalInfo from "./personal-info";
import PlanSelection from "./plan-selection";
import StepList from "./step-list";
import Summary from "./summary";
import ThankYou from "./thank-you";

const PLAN_STEP = 1;
const LAST_STEP = steps.length - 1;
const NO_DETAILS: PersonalDetails = { name: "", email: "", phone: "" };

export default function SignUpForm() {
  const historyStep = useStep();
  const [details, setDetails] = useState(NO_DETAILS);
  const [planId, setPlanId] = useState<PlanId | null>(null);
  const [billing, setBilling] = useState<Billing>("monthly");
  const [addOnIds, setAddOnIds] = useState<AddOnId[]>([]);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const step = isConfirmed ? steps.length : historyStep;
  const plan = plans.find(({ id }) => id === planId);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const announcedStep = useRef(step);

  useEffect(() => {
    if (announcedStep.current === step) return;

    announcedStep.current = step;
    headingRef.current?.focus();
  }, [step]);

  function openNextStep() {
    pushStep(step + 1);
  }

  function confirm() {
    flushSync(() => setIsConfirmed(true));
    returnToStep(0);
  }

  function toggleAddOn(id: AddOnId) {
    setAddOnIds((selected) =>
      selected.includes(id)
        ? selected.filter((other) => other !== id)
        : [...selected, id],
    );
  }

  return (
    <div className="flex grow flex-col lg:min-h-150 lg:w-235 lg:grow-0 lg:flex-row lg:rounded-card lg:v-card lg:p-4">
      <StepList currentStep={Math.min(step, LAST_STEP)} />
      {step === 0 && (
        <PersonalInfo
          step={step}
          headingRef={headingRef}
          details={details}
          onSave={(saved) => {
            setDetails(saved);
            openNextStep();
          }}
        />
      )}
      {step === PLAN_STEP && (
        <PlanSelection
          step={step}
          headingRef={headingRef}
          planId={planId}
          billing={billing}
          onPlanChange={setPlanId}
          onBillingChange={setBilling}
          onContinue={openNextStep}
        />
      )}
      {step === 2 && (
        <AddOnSelection
          step={step}
          headingRef={headingRef}
          addOnIds={addOnIds}
          billing={billing}
          onToggle={toggleAddOn}
          onContinue={openNextStep}
        />
      )}
      {step === LAST_STEP && plan && (
        <Summary
          step={step}
          headingRef={headingRef}
          plan={plan}
          addOns={addOns.filter(({ id }) => addOnIds.includes(id))}
          billing={billing}
          onChangePlan={() => returnToStep(PLAN_STEP)}
          onConfirm={confirm}
        />
      )}
      {isConfirmed && <ThankYou headingRef={headingRef} />}
    </div>
  );
}
