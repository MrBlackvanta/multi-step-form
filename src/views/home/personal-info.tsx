import {
  readPersonalDetails,
  validatePersonalDetails,
  type PersonalDetails,
} from "@/lib";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import StepForm from "./step-form";
import TextField from "./text-field";

type PersonalInfoProps = {
  step: number;
  headingRef: React.Ref<HTMLHeadingElement>;
  details: PersonalDetails;
  onSave: (details: PersonalDetails) => void;
};

export default function PersonalInfo({
  step,
  headingRef,
  details,
  onSave,
}: PersonalInfoProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [rejected, setRejected] = useState<PersonalDetails | null>(null);
  const values = rejected ?? details;
  const errors = rejected ? validatePersonalDetails(rejected) : {};

  function submit(data: FormData) {
    const submitted = readPersonalDetails(data);
    const isValid =
      Object.keys(validatePersonalDetails(submitted)).length === 0;

    if (isValid) {
      onSave(submitted);
      return;
    }

    flushSync(() => setRejected(submitted));
    formRef.current
      ?.querySelector<HTMLInputElement>("[aria-invalid=true]")
      ?.focus();
  }

  return (
    <StepForm
      ref={formRef}
      step={step}
      headingRef={headingRef}
      action={submit}
      onChange={(event) => {
        if (!rejected) return;
        setRejected(readPersonalDetails(new FormData(event.currentTarget)));
      }}
    >
      <div className="mt-5.5 grid gap-4 sm:mt-8.75 sm:gap-6">
        <TextField
          name="name"
          label="Name"
          autoComplete="name"
          enterKeyHint="next"
          placeholder="e.g. Stephen King"
          defaultValue={values.name}
          error={errors.name}
        />
        <TextField
          type="email"
          name="email"
          label="Email Address"
          autoComplete="email"
          enterKeyHint="next"
          placeholder="e.g. stephenking@lorem.com"
          defaultValue={values.email}
          error={errors.email}
        />
        <TextField
          type="tel"
          name="phone"
          label="Phone Number"
          autoComplete="tel"
          enterKeyHint="next"
          placeholder="e.g. +1 234 567 890"
          defaultValue={values.phone}
          error={errors.phone}
        />
      </div>
    </StepForm>
  );
}
