import { steps } from "@/data";

type StepListProps = {
  currentStep: number;
};

export default function StepList({ currentStep }: StepListProps) {
  return (
    <ol
      aria-label="Progress"
      className="flex v-sidebar justify-center gap-4 pt-8 text-white uppercase lg:flex-col lg:justify-start lg:gap-8 lg:pt-10 lg:pl-8"
    >
      {steps.map(({ name }, index) => (
        <li
          key={name}
          aria-current={index === currentStep ? "step" : undefined}
          className="group/step flex gap-4"
        >
          <span
            aria-hidden="true"
            className="grid size-8.25 place-items-center rounded-full border border-white text-body-m font-bold forced-color-adjust-none group-aria-[current=step]/step:border-light-blue group-aria-[current=step]/step:bg-light-blue group-aria-[current=step]/step:text-marine-blue group-aria-[current=step]/step:[view-transition-name:step-marker]"
          >
            {index + 1}
          </span>
          <span className="sr-only lg:not-sr-only">
            <span className="block text-body-s/3.5 text-pastel-blue">
              Step {index + 1}
            </span>
            <span className="mt-0.75 block text-body-m/4 font-bold tracking-step">
              {name}
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}
