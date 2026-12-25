export type Billing = "monthly" | "yearly";

export type Price = Record<Billing, number>;

export type PricedItem = {
  name: string;
  price: Price;
};
