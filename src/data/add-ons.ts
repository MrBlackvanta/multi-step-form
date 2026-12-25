import type { AddOn } from "./add-ons.types";

export const addOns: AddOn[] = [
  {
    id: "online-service",
    name: "Online service",
    description: "Access to multiplayer games",
    price: { monthly: 1, yearly: 10 },
  },
  {
    id: "larger-storage",
    name: "Larger storage",
    description: "Extra 1TB of cloud save",
    price: { monthly: 2, yearly: 20 },
  },
  {
    id: "customizable-profile",
    name: "Customizable profile",
    description: "Custom theme on your profile",
    price: { monthly: 2, yearly: 20 },
  },
];
