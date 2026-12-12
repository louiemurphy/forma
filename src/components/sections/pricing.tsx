import { Container } from "@/components/ui/container";
import { PricingPlans } from "./pricing/pricing-plans";
import "./pricing.css";

export function Pricing() {
  return (
    <section
      id="pricing"
      className="pricing-section"
      aria-labelledby="pricing-title"
    >
      <Container>
        <div className="pricing-intro">
          <p className="marketing-eyebrow">Pricing</p>
          <h2 className="type-h2" id="pricing-title">
            Make space for better work.
          </h2>
          <p>Straightforward plans for individuals and teams.</p>
        </div>
        <PricingPlans />
        <p className="pricing-disclosure">
          Illustrative pricing for the Forma product concept. No payments are
          collected. Plan features are proposed capabilities.
        </p>
      </Container>
    </section>
  );
}
