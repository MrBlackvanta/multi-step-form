import { ThankYouIcon } from "@/components/icons";
import { MessagePanel } from "@/components/layout";
import StepHeading from "./step-heading";

type ThankYouProps = {
  headingRef: React.Ref<HTMLHeadingElement>;
};

export default function ThankYou({ headingRef }: ThankYouProps) {
  return (
    <MessagePanel aria-labelledby="step-title">
      <div className="v-step">
        <ThankYouIcon className="mx-auto mb-6 size-14 motion-safe:transition-[scale] motion-safe:delay-150 motion-safe:duration-300 sm:mb-8 sm:size-20 motion-safe:starting:scale-50" />
        <StepHeading ref={headingRef}>Thank you!</StepHeading>
        <p className="mt-2.25 text-cool-gray sm:mt-3.5">
          Thanks for confirming your subscription! We hope you have fun using
          our platform. If you ever need support, please feel free to email us
          at support@loremgaming.com.
        </p>
      </div>
    </MessagePanel>
  );
}
