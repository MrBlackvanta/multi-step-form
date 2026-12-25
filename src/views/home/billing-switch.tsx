import type { Billing } from "@/data";

type BillingOptionProps = {
  value: Billing;
  label: string;
  isSelected: boolean;
  onSelect: (billing: Billing) => void;
};

type BillingSwitchProps = {
  billing: Billing;
  onChange: (billing: Billing) => void;
};

function BillingOption({
  value,
  label,
  isSelected,
  onSelect,
}: BillingOptionProps) {
  return (
    <label className="v-billing-option">
      <input
        type="radio"
        name="billing"
        value={value}
        defaultChecked={isSelected}
        onChange={() => onSelect(value)}
        className="sr-only"
      />
      {label}
    </label>
  );
}

export default function BillingSwitch({
  billing,
  onChange,
}: BillingSwitchProps) {
  const isYearly = billing === "yearly";

  return (
    <fieldset className="group/billing mt-6 flex h-12 items-center justify-center gap-6 rounded-control bg-alabaster text-body-m/4 font-medium sm:mt-8 sm:grid sm:grid-cols-[1fr_auto_1fr]">
      <legend className="sr-only">Billing</legend>
      <BillingOption
        value="monthly"
        label="Monthly"
        isSelected={!isYearly}
        onSelect={onChange}
      />
      <span className="w-9.5 rounded-full bg-marine-blue p-1 outline-offset-2 outline-purplish-blue group-has-focus-visible/billing:outline-2 forced-colors:border">
        <span
          data-yearly={isYearly || undefined}
          className="block size-3 rounded-full bg-white forced-color-adjust-none data-yearly:translate-x-4.5 motion-safe:transition-[translate]"
        />
      </span>
      <BillingOption
        value="yearly"
        label="Yearly"
        isSelected={isYearly}
        onSelect={onChange}
      />
    </fieldset>
  );
}
