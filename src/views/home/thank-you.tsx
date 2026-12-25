import { ThankYouIcon } from "@/components/icons";
import StepHeading from "./step-heading";

type ThankYouProps = {
  headingRef: React.Ref<HTMLHeadingElement>;
};

export default function ThankYou({ headingRef }: ThankYouProps) {
  return (
    <section
      aria-labelledby="step-title"
      className="flex flex-col items-center justify-center text-center max-lg:mx-auto max-lg:-mt-18.25 max-lg:mb-6 max-lg:min-h-100 max-lg:w-[calc(100%-2rem)] max-lg:max-w-132.5 max-lg:rounded-panel max-lg:v-card max-lg:p-6 sm:max-lg:min-h-135 sm:max-lg:px-10 lg:ml-25 lg:w-112.5"
    >
      <ThankYouIcon className="mb-6 size-14 sm:mb-8 sm:size-20" />
      <StepHeading ref={headingRef}>Thank you!</StepHeading>
      <p className="mt-2.25 text-cool-gray sm:mt-3.5">
        Thanks for confirming your subscription! We hope you have fun using our
        platform. If you ever need support, please feel free to email us at
        support@loremgaming.com.
      </p>
    </section>
  );
}
