type StepNavProps = {
  isFirstStep: boolean;
  isLastStep: boolean;
};

function isRepeatClick(event: React.MouseEvent) {
  return event.detail > 1;
}

export default function StepNav({ isFirstStep, isLastStep }: StepNavProps) {
  return (
    <div className="sticky bottom-0 mt-auto flex items-center bg-white p-4 text-body-m/4 font-medium sm:static sm:p-0 sm:text-body-l/4.5">
      {!isFirstStep && (
        <button
          type="button"
          onClick={(event) => {
            if (!isRepeatClick(event)) window.history.back();
          }}
          className="py-2.5 text-cool-gray hover:text-marine-blue motion-safe:transition-[color]"
        >
          Go Back
        </button>
      )}
      <button
        type="submit"
        onClick={(event) => {
          if (isRepeatClick(event)) event.preventDefault();
        }}
        data-confirm={isLastStep || undefined}
        className="ml-auto h-10 min-w-24.25 rounded-control-sm bg-marine-blue px-4 text-white hover:bg-marine-blue-light data-confirm:bg-purplish-blue data-confirm:hover:bg-purplish-blue-light motion-safe:transition-[background-color] sm:h-12 sm:min-w-30.75 sm:rounded-control sm:px-6 forced-colors:border"
      >
        {isLastStep ? "Confirm" : "Next Step"}
      </button>
    </div>
  );
}
