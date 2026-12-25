import type { Price } from "./plans.types";

export type AddOnId =
  | "online-service"
  | "larger-storage"
  | "customizable-profile";

export type AddOn = {
  id: AddOnId;
  name: string;
  description: string;
  price: Price;
};
