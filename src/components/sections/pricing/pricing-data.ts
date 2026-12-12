export type PricingPlan = {
  id: "personal" | "team";
  name: string;
  description: string;
  monthlyCents: number;
  perUser: boolean;
  features: readonly string[];
};
export const annualDiscountPercent = 20;
export const pricingPlans: readonly PricingPlan[] = [
  {
    id: "personal",
    name: "Personal",
    description: "For individuals who want a clearer way to work.",
    monthlyCents: 1200,
    perUser: false,
    features: [
      "Personal workspace",
      "Meeting summaries",
      "Document organization",
      "Workspace search",
      "Task management",
    ],
  },
  {
    id: "team",
    name: "Team",
    description: "For teams that want to move forward together.",
    monthlyCents: 2400,
    perUser: true,
    features: [
      "Everything in Personal",
      "Shared team workspace",
      "Collaborative knowledge",
      "Team task management",
      "Priority support",
    ],
  },
];
export function getPrice(monthlyCents: number, yearly: boolean) {
  const equivalentCents = yearly
    ? Math.round((monthlyCents * (100 - annualDiscountPercent)) / 100)
    : monthlyCents;
  return { equivalentCents, annualCents: equivalentCents * 12 };
}
export function formatUsd(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}
