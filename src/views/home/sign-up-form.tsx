"use client";

import { addOns, plans, type AddOnId, type Billing, type PlanId } from "@/data";
import {
  pushStep,
  returnToStep,
  useShownStep,
  useStep,
  type PersonalDetails,
} from "@/lib";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import AddOnSelection from "./add-on-selection";
import PersonalInfo from "./personal-info";
import PlanSelection from "./plan-selection";
import StepList from "./step-list";
import Summary from "./summary";
import ThankYou from "./thank-you";

const STEP = { info: 0, plan: 1, addOns: 2, summary: 3, thankYou: 4 };
const NO_DETAILS: PersonalDetails = { name: "", email: "", phone: "" };

export default function SignUpForm() {
  const historyStep = useStep();
  const [details, setDetails] = useState(NO_DETAILS);
  const [planId, setPlanId] = useState<PlanId | null>(null);
  const [billing, setBilling] = useState<Billing>("monthly");
  const [addOnIds, setAddOnIds] = useState<AddOnId[]>([]);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const step = useShownStep(isConfirmed ? STEP.thankYou : historyStep);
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
    if (isConfirmed) return;

    flushSync(() => setIsConfirmed(true));
    returnToStep(STEP.info);
  }

  function toggleAddOn(id: AddOnId) {
    setAddOnIds((selected) =>
      selected.includes(id)
        ? selected.filter((other) => other !== id)
        : [...selected, id],
    );
  }

  return (
    <>
      <StepList currentStep={Math.min(step, STEP.summary)} />
      {step === STEP.info && (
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
      {step === STEP.plan && (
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
      {step === STEP.addOns && (
        <AddOnSelection
          step={step}
          headingRef={headingRef}
          addOnIds={addOnIds}
          billing={billing}
          onToggle={toggleAddOn}
          onContinue={openNextStep}
        />
      )}
      {step === STEP.summary && plan && (
        <Summary
          step={step}
          headingRef={headingRef}
          plan={plan}
          addOns={addOns.filter(({ id }) => addOnIds.includes(id))}
          billing={billing}
          onChangePlan={() => returnToStep(STEP.plan)}
          onConfirm={confirm}
        />
      )}
      {step === STEP.thankYou && <ThankYou headingRef={headingRef} />}
    </>
  );
}
