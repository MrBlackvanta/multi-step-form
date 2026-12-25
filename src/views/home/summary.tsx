import type { AddOn, Billing, Plan } from "@/data";
import { formatPrice, ignoreRepeatClick, totalPrice } from "@/lib";
import CountingPrice from "./counting-price";
import StepForm from "./step-form";
import type { StepProps } from "./step.types";

const BILLING_TEXT: Record<Billing, { label: string; period: string }> = {
  monthly: { label: "Monthly", period: "month" },
  yearly: { label: "Yearly", period: "year" },
};

type SummaryProps = StepProps & {
  plan: Plan;
  addOns: AddOn[];
  billing: Billing;
  onChangePlan: () => void;
  onConfirm: () => void;
};

export default function Summary({
  step,
  headingRef,
  plan,
  addOns,
  billing,
  onChangePlan,
  onConfirm,
}: SummaryProps) {
  const { label, period } = BILLING_TEXT[billing];
  const total = totalPrice([plan, ...addOns], billing);

  return (
    <StepForm step={step} headingRef={headingRef} action={onConfirm}>
      <div className="rounded-control bg-alabaster px-4 pt-4.75 pb-3.75 text-body-m sm:px-6 sm:pt-5 sm:pb-5.75 forced-colors:border">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-body-m/4 font-medium sm:text-body-l/4.5">
              {plan.name} ({label})
            </p>
            <button
              type="button"
              onClickCapture={ignoreRepeatClick}
              onClick={onChangePlan}
              className="relative mt-px text-cool-gray underline before:absolute before:-inset-2 hover:text-purplish-blue motion-safe:transition-[color] sm:mt-1"
            >
              Change <span className="sr-only">plan</span>
            </button>
          </div>
          <p className="font-bold sm:text-body-l/5">
            {formatPrice(plan.price[billing], billing)}
          </p>
        </div>
        {addOns.length > 0 && (
          <ul
            aria-label="Add-ons"
            className="mt-2.75 grid gap-3 border-t border-cool-gray/15 pt-3.25 sm:mt-5.75 sm:gap-4 sm:pt-4.25"
          >
            {addOns.map(({ id, name, price }) => (
              <li key={id} className="flex justify-between gap-4">
                <span className="text-cool-gray">{name}</span>
                <span>{`+${formatPrice(price[billing], billing)}`}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="mt-6 flex items-baseline justify-between gap-4 px-4 text-body-m text-cool-gray sm:mt-6.25 sm:px-6">
        Total (per {period})
        <strong className="text-body-l/5 font-bold text-purplish-blue sm:text-total">
          <CountingPrice amount={total} billing={billing} startsAtZero />
        </strong>
      </p>
    </StepForm>
  );
}
