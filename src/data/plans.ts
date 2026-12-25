import { AdvancedIcon, ArcadeIcon, ProIcon } from "@/components/icons";
import type { Plan } from "./plans.types";

export const plans: Plan[] = [
  {
    id: "arcade",
    name: "Arcade",
    price: { monthly: 9, yearly: 90 },
    Icon: ArcadeIcon,
  },
  {
    id: "advanced",
    name: "Advanced",
    price: { monthly: 12, yearly: 120 },
    Icon: AdvancedIcon,
  },
  {
    id: "pro",
    name: "Pro",
    price: { monthly: 15, yearly: 150 },
    Icon: ProIcon,
  },
];
