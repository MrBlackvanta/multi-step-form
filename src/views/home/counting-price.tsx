import type { Billing } from "@/data";
import { formatPrice } from "@/lib";
import type { CSSProperties } from "react";

type CountingPriceProps = {
  amount: number;
  billing: Billing;
  startsAtZero?: boolean;
};

export default function CountingPrice({
  amount,
  billing,
  startsAtZero,
}: CountingPriceProps) {
  const price = formatPrice(amount, billing);
  const [currency, period] = price.split(String(amount));

  return (
    <>
      <span className="sr-only">{price}</span>
      <span aria-hidden="true">
        {currency}
        <span
          data-starts-at-zero={startsAtZero}
          className="v-count"
          style={{ "--count": amount } as CSSProperties}
        />
        {period}
      </span>
    </>
  );
}
