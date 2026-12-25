import { CheckmarkIcon } from "@/components/icons";
import type { AddOn, Billing } from "@/data";
import { formatPrice } from "@/lib";

type AddOnRowProps = {
  addOn: AddOn;
  billing: Billing;
  isSelected: boolean;
  onToggle: () => void;
};

export default function AddOnRow({
  addOn: { id, name, description, price },
  billing,
  isSelected,
  onToggle,
}: AddOnRowProps) {
  return (
    <label className="group/add-on v-option items-center gap-4 px-3.75 pt-3.25 pb-2.75 sm:gap-6 sm:px-5.75 sm:pt-4.75 sm:pb-4.5">
      <input
        type="checkbox"
        name="add-ons"
        value={id}
        defaultChecked={isSelected}
        onChange={onToggle}
        className="v-option-input"
      />
      <span className="grid size-5 shrink-0 place-items-center rounded-control-sm border border-light-gray text-white group-has-checked/add-on:border-purplish-blue group-has-checked/add-on:bg-purplish-blue">
        <CheckmarkIcon className="invisible group-has-checked/add-on:visible" />
      </span>
      <span className="grow">
        <span className="block text-body-m/4 font-medium sm:text-body-l/4.5">
          {name}
        </span>
        <span className="mt-0.5 block text-body-s/4.5 text-cool-gray sm:mt-1 sm:text-body-m">
          {description}
        </span>
      </span>
      <span className="shrink-0 text-body-s text-purplish-blue sm:text-body-m">
        {`+${formatPrice(price[billing], billing)}`}
      </span>
    </label>
  );
}
