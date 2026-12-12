import { Container } from "@/components/ui/container";
import { DemoTrigger } from "@/components/ui/demo-dialog";
import { ArrowRight } from "lucide-react";
import "./hero.css";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Container>
        <p className="hero-eyebrow marketing-eyebrow">A better way to work</p>
        <div className="hero-composition">
          <h1 id="hero-title" className="hero-title type-display">
            <span>Make room for</span> <span>meaningful work.</span>
          </h1>
          <div className="hero-support">
            <p className="hero-copy">
              Forma brings your meetings, documents, and next steps together, so
              you can spend less time organizing work and more time doing it.
            </p>
            <div className="hero-actions">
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
