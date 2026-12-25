import { ThankYouIcon } from "@/components/icons";
import { MessagePanel } from "@/components/layout";
import StepHeading from "./step-heading";

type ThankYouProps = {
  headingRef: React.Ref<HTMLHeadingElement>;
};

export default function ThankYou({ headingRef }: ThankYouProps) {
  return (
    <MessagePanel aria-labelledby="step-title">
      <ThankYouIcon className="mb-6 size-14 sm:mb-8 sm:size-20" />
      <StepHeading ref={headingRef}>Thank you!</StepHeading>
      <p className="mt-2.25 text-cool-gray sm:mt-3.5">
        Thanks for confirming your subscription! We hope you have fun using our
        platform. If you ever need support, please feel free to email us at
        support@loremgaming.com.
      </p>
    </MessagePanel>
  );
}
