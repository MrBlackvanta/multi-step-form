import { describe, expect, it } from "vite-plus/test";
import {
  readPersonalDetails,
  validatePersonalDetails,
} from "./personal-details";

const REQUIRED = "This field is required";
const BAD_EMAIL = "Enter a valid email";

const complete = {
  name: "Ada Lovelace",
  email: "ada@lorem.com",
  phone: "+1 234 567 890",
};

describe("validatePersonalDetails", () => {
  it("accepts complete details", () => {
    expect(validatePersonalDetails(complete)).toEqual({});
  });

  it.each(["name", "email", "phone"] as const)("requires %s", (field) => {
    expect(validatePersonalDetails({ ...complete, [field]: "" })).toEqual({
      [field]: REQUIRED,
    });
  });

  it("reports every missing field at once", () => {
    expect(validatePersonalDetails({ name: "", email: "", phone: "" })).toEqual(
      { name: REQUIRED, email: REQUIRED, phone: REQUIRED },
    );
  });

  it.each([
    "ada",
    "ada@",
    "@lorem.com",
    "ada@lorem",
    "ada@lorem.",
    "ada@.com",
    "ada@@lorem.com",
    "ada lovelace@lorem.com",
    "ada@lorem.com, bob@lorem.com",
  ])("rejects the email %s", (email) => {
    expect(validatePersonalDetails({ ...complete, email })).toEqual({
      email: BAD_EMAIL,
    });
  });

  it.each(["ada+news@lorem.co.uk", "a.d-a_1@sub.lorem.com", "عدي@مثال.مصر"])(
    "accepts the email %s",
    (email) => {
      expect(validatePersonalDetails({ ...complete, email })).toEqual({});
    },
  );
});

describe("readPersonalDetails", () => {
  it("trims every field, so spaces alone count as empty", () => {
    const data = new FormData();
    data.set("name", "  Ada Lovelace ");
    data.set("email", " ada@lorem.com ");
    data.set("phone", "   ");

    expect(readPersonalDetails(data)).toEqual({
      name: "Ada Lovelace",
      email: "ada@lorem.com",
      phone: "",
    });
  });

  it("reads a missing field as empty", () => {
    expect(readPersonalDetails(new FormData())).toEqual({
      name: "",
      email: "",
      phone: "",
    });
  });
});
