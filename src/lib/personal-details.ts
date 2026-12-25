export type PersonalDetails = {
  name: string;
  email: string;
  phone: string;
};

export type PersonalDetailsErrors = Partial<
  Record<keyof PersonalDetails, string>
>;

const REQUIRED = "This field is required";
const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function readPersonalDetails(data: FormData): PersonalDetails {
  const read = (field: keyof PersonalDetails) => {
    const value = data.get(field);

    return typeof value === "string" ? value.trim() : "";
  };

  return { name: read("name"), email: read("email"), phone: read("phone") };
}

export function validatePersonalDetails({
  name,
  email,
  phone,
}: PersonalDetails) {
  const errors: PersonalDetailsErrors = {};

  if (!name) errors.name = REQUIRED;
  if (!email) errors.email = REQUIRED;
  else if (!EMAIL_FORMAT.test(email)) errors.email = "Enter a valid email";
  if (!phone) errors.phone = REQUIRED;

  return errors;
}
