import type { PricedItem } from "./pricing.types";

export type PlanId = "arcade" | "advanced" | "pro";

export type Plan = PricedItem & {
  id: PlanId;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};
