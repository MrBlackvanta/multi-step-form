import { ignoreRepeatClick } from "@/lib";

type StepNavProps = {
  isFirstStep: boolean;
  isLastStep: boolean;
};

export default function StepNav({ isFirstStep, isLastStep }: StepNavProps) {
  return (
    <div className="sticky bottom-0 mt-auto flex items-center bg-white p-4 text-body-m/4 font-medium in-data-leaving:[view-transition-name:step-nav] sm:static sm:p-0 sm:text-body-l/4.5">
      {!isFirstStep && (
        <button
          type="button"
          onClickCapture={ignoreRepeatClick}
          onClick={() => window.history.back()}
          className="py-2.5 text-cool-gray hover:text-marine-blue motion-safe:transition-[color]"
        >
          Go Back
        </button>
      )}
      <button
        type="submit"
        onClickCapture={ignoreRepeatClick}
        data-confirm={isLastStep || undefined}
        className="ml-auto v-button data-confirm:bg-purplish-blue data-confirm:hover:bg-purplish-blue-light"
      >
        {isLastStep ? "Confirm" : "Next Step"}
      </button>
    </div>
  );
}
