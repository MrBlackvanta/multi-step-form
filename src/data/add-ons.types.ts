import type { PricedItem } from "./pricing.types";

export type AddOnId =
  | "online-service"
  | "larger-storage"
  | "customizable-profile";

export type AddOn = PricedItem & {
  id: AddOnId;
  description: string;
};
