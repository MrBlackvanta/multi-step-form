import { plans, type Billing, type PlanId } from "@/data";
import { ignoreRepeatClick } from "@/lib";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import BillingSwitch from "./billing-switch";
import PlanCard from "./plan-card";
import StepForm from "./step-form";

type PlanSelectionProps = {
  step: number;
  headingRef: React.Ref<HTMLHeadingElement>;
  planId: PlanId | null;
  billing: Billing;
  onPlanChange: (planId: PlanId) => void;
  onBillingChange: (billing: Billing) => void;
  onContinue: () => void;
};

export default function PlanSelection({
  step,
  headingRef,
  planId,
  billing,
  onPlanChange,
  onBillingChange,
  onContinue,
}: PlanSelectionProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [wasSubmitted, setWasSubmitted] = useState(false);
  const isMissingPlan = wasSubmitted && !planId;

  function submit() {
    if (planId) {
      onContinue();
      return;
    }

    flushSync(() => setWasSubmitted(true));
    formRef.current?.querySelector<HTMLInputElement>("[name=plan]")?.focus();
  }

  return (
    <StepForm ref={formRef} step={step} headingRef={headingRef} action={submit}>
      <fieldset
        aria-describedby={isMissingPlan ? "plan-error" : undefined}
        data-invalid={isMissingPlan || undefined}
        onClickCapture={ignoreRepeatClick}
        className="group/plans relative grid gap-3 sm:grid-cols-3 sm:gap-4.5"
      >
        <legend className="sr-only">Plan</legend>
        {isMissingPlan && (
          <p
            id="plan-error"
            className="absolute right-0 bottom-full mb-0.75 text-body-s/3.5 font-bold text-strawberry-red sm:mb-2 sm:text-body-m/4"
          >
            Select a plan to continue
          </p>
        )}
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            billing={billing}
            isSelected={plan.id === planId}
            onSelect={() => onPlanChange(plan.id)}
          />
        ))}
      </fieldset>
      <BillingSwitch billing={billing} onChange={onBillingChange} />
    </StepForm>
  );
}
