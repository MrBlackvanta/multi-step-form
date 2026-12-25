import type { Billing, Plan } from "@/data";
import CountingPrice from "./counting-price";

type PlanCardProps = {
  plan: Plan;
  billing: Billing;
  isSelected: boolean;
  onSelect: () => void;
};

export default function PlanCard({
  plan: { id, name, price, Icon },
  billing,
  isSelected,
  onSelect,
}: PlanCardProps) {
  return (
    <label className="v-option gap-3.5 px-3.75 pt-4 pb-3.75 group-data-invalid/plans:not-hover:border-strawberry-red sm:flex-col sm:gap-10.5 sm:pt-4.75 sm:pb-3.25">
      <input
        type="radio"
        name="plan"
        value={id}
        required
        defaultChecked={isSelected}
        onChange={onSelect}
        className="v-option-input"
      />
      <Icon className="shrink-0" />
      <span className="pt-px">
        <span className="block text-body-l/4.5 font-medium">{name}</span>
        <span className="mt-1.25 block text-body-m text-cool-gray">
          <CountingPrice amount={price[billing]} billing={billing} />
        </span>
        <span
          aria-hidden={billing === "monthly"}
          className="grid grid-rows-[1fr] text-body-s aria-hidden:grid-rows-[0fr] motion-safe:transition-[grid-template-rows] motion-safe:duration-300"
        >
          <span className="min-h-0 overflow-clip">
            <span className="block pt-0.5 sm:pt-0.75">2 months free</span>
          </span>
        </span>
      </span>
    </label>
  );
}
