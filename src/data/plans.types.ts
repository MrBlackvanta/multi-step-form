export type Billing = "monthly" | "yearly";

export type Price = Record<Billing, number>;

export type PlanId = "arcade" | "advanced" | "pro";

export type Plan = {
  id: PlanId;
  name: string;
  price: Price;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};
