import type { Billing, PricedItem } from "@/data";

export function totalPrice(
  items: Pick<PricedItem, "price">[],
  billing: Billing,
) {
  return items.reduce((total, { price }) => total + price[billing], 0);
}
