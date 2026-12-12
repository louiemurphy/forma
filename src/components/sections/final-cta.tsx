import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { DemoTrigger } from "@/components/ui/demo-dialog";
import "./final-cta.css";
export function FinalCta() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <Container>
        <p className="marketing-eyebrow">Your work, in focus.</p>
        <div className="final-cta-layout">
          <h2 className="type-h2" id="final-cta-title">
            Less noise. More meaningful work.
          </h2>
          <div>
            <p>Bring everything that matters into one focused workspace.</p>
            <div className="final-cta-actions">
              <DemoTrigger size="lg" />
              <a
                href="#product"
                className="button button-secondary button-secondary-dark button-lg"
              >
                Explore the product <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
