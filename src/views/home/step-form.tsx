import { steps } from "@/data";
import StepNav from "./step-nav";

type StepFormProps = React.ComponentProps<"form"> & {
  step: number;
  headingRef: React.Ref<HTMLHeadingElement>;
};

export default function StepForm({
  step,
  headingRef,
  children,
  ...props
}: StepFormProps) {
  const { title, intro } = steps[step];

  return (
    <form
      noValidate
      aria-labelledby="step-title"
      className="flex grow flex-col sm:max-lg:mx-auto sm:max-lg:-mt-18.25 sm:max-lg:min-h-135 sm:max-lg:w-132.5 sm:max-lg:grow-0 sm:max-lg:rounded-panel sm:max-lg:v-card sm:max-lg:p-10 sm:max-lg:pb-8 lg:ml-25 lg:w-112.5 lg:grow-0 lg:pt-10 lg:pb-4"
      {...props}
    >
      <div className="max-sm:mx-auto max-sm:-mt-18.25 max-sm:mb-6 max-sm:w-[calc(100%-2rem)] max-sm:max-w-132.5 max-sm:rounded-panel max-sm:v-card max-sm:px-6 max-sm:py-8">
        <h1
          ref={headingRef}
          id="step-title"
          tabIndex={-1}
          className="scroll-mt-40 text-heading-sm focus-visible:outline-transparent sm:text-heading"
        >
          {title}
        </h1>
        <p className="mt-2.25 text-cool-gray sm:mt-2.75 sm:text-body-l/5">
          {intro}
        </p>
        <div className="mt-5.5 sm:mt-10">{children}</div>
      </div>
      <StepNav
        isFirstStep={step === 0}
        isLastStep={step === steps.length - 1}
      />
    </form>
  );
}
