import { addOns, type AddOnId, type Billing } from "@/data";
import AddOnRow from "./add-on-row";
import StepForm from "./step-form";

type AddOnSelectionProps = {
  step: number;
  headingRef: React.Ref<HTMLHeadingElement>;
  addOnIds: AddOnId[];
  billing: Billing;
  onToggle: (addOnId: AddOnId) => void;
  onContinue: () => void;
};

export default function AddOnSelection({
  step,
  headingRef,
  addOnIds,
  billing,
  onToggle,
  onContinue,
}: AddOnSelectionProps) {
  return (
    <StepForm step={step} headingRef={headingRef} action={onContinue}>
      <fieldset className="grid gap-3 sm:gap-4">
        <legend className="sr-only">Add-ons</legend>
        {addOns.map((addOn) => (
          <AddOnRow
            key={addOn.id}
            addOn={addOn}
            billing={billing}
            isSelected={addOnIds.includes(addOn.id)}
            onToggle={() => onToggle(addOn.id)}
          />
        ))}
      </fieldset>
    </StepForm>
  );
}
