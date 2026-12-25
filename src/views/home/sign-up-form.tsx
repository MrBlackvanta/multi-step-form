"use client";

import { steps, type AddOnId, type Billing, type PlanId } from "@/data";
import { pushStep, useStep, type PersonalDetails } from "@/lib";
import { useEffect, useRef, useState } from "react";
import AddOnSelection from "./add-on-selection";
import PersonalInfo from "./personal-info";
import PlanSelection from "./plan-selection";
import StepForm from "./step-form";
import StepList from "./step-list";

const NO_DETAILS: PersonalDetails = { name: "", email: "", phone: "" };

export default function SignUpForm() {
  const step = useStep();
  const [details, setDetails] = useState(NO_DETAILS);
  const [planId, setPlanId] = useState<PlanId | null>(null);
  const [billing, setBilling] = useState<Billing>("monthly");
  const [addOnIds, setAddOnIds] = useState<AddOnId[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const announcedStep = useRef(step);

  useEffect(() => {
    if (announcedStep.current === step) return;

    announcedStep.current = step;
    headingRef.current?.focus();
  }, [step]);

  function openNextStep() {
    if (step < steps.length - 1) pushStep(step + 1);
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
      <StepList currentStep={step} />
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
      {step === 1 && (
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
      {step > 2 && (
        <StepForm step={step} headingRef={headingRef} action={openNextStep} />
      )}
    </div>
  );
}
