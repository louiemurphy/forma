"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "motion";
import { Check } from "lucide-react";
import { DemoTrigger } from "@/components/ui/demo-dialog";
import {
  annualDiscountPercent,
  formatUsd,
  getPrice,
  pricingPlans,
} from "./pricing-data";

export function PricingPlans() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const yearly = billing === "yearly";
  const prices = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !prices.current
    )
      return;
    const animation = animate(
      prices.current.querySelectorAll(".plan-price strong"),
      { opacity: [0.65, 1] },
      { duration: 0.2, ease: "easeOut" },
    );
    return () => animation.complete();
  }, [billing]);
  return (
    <div className="pricing-interactive">
      <fieldset className="billing-selector">
        <legend className="sr-only">Billing period</legend>
        <label>
          <input
            type="radio"
            name="billing"
            value="monthly"
            checked={!yearly}
            onChange={() => setBilling("monthly")}
          />
          <span>Monthly</span>
        </label>
        <label>
          <input
            type="radio"
            name="billing"
            value="yearly"
            checked={yearly}
            onChange={() => setBilling("yearly")}
          />
          <span>
            Yearly <small>Save {annualDiscountPercent}%</small>
          </span>
        </label>
      </fieldset>
      <div className="pricing-plans" ref={prices}>
        {pricingPlans.map((plan) => {
          const price = getPrice(plan.monthlyCents, yearly);
          return (
            <article
              key={plan.id}
              className={`pricing-plan pricing-${plan.id}`}
              aria-labelledby={`${plan.id}-title`}
            >
              <div className="plan-intro">
                <p className="plan-index marketing-eyebrow">
                  {plan.id === "personal" ? "Individual" : "Collaboration"}
                </p>
                <h3 id={`${plan.id}-title`}>{plan.name}</h3>
                <p>{plan.description}</p>
              </div>
              <div className="plan-price">
                <p>
                  <strong>{formatUsd(price.equivalentCents)}</strong>
                  <span>
                    {" "}
                    / {plan.perUser ? "user / month" : "month"}
                    {yearly ? " equivalent" : ""}
                  </span>
                </p>
                <p className="billing-detail">
                  {yearly
                    ? `Billed annually at ${formatUsd(price.annualCents)}${plan.perUser ? " per user" : ""}.`
                    : `Billed monthly${plan.perUser ? " per user" : ""}.`}
                </p>
              </div>
              <DemoTrigger
                className="plan-button"
                plan={plan.id === "team" ? "team" : "personal"}
              />
              <div className="plan-features">
                <p className="marketing-eyebrow">Proposed features</p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={16} strokeWidth={1.8} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
