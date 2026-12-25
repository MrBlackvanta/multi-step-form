type StepHeadingProps = {
  ref: React.Ref<HTMLHeadingElement>;
  children: string;
};

export default function StepHeading({ ref, children }: StepHeadingProps) {
  return (
    <h1
      ref={ref}
      id="step-title"
      tabIndex={-1}
      className="scroll-mt-40 text-heading-sm focus-visible:outline-transparent sm:text-heading"
    >
      {children}
    </h1>
  );
}
