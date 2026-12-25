import type { Billing, Price } from "@/data";

export function totalPrice(items: { price: Price }[], billing: Billing) {
  return items.reduce((total, { price }) => total + price[billing], 0);
}
