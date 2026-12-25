import type { Billing } from "@/data";

const PERIOD: Record<Billing, string> = { monthly: "mo", yearly: "yr" };

export function formatPrice(amount: number, billing: Billing) {
  return `$${amount}/${PERIOD[billing]}`;
}
