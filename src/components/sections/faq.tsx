import { Container } from "@/components/ui/container";
import { FaqAccordion } from "./faq-accordion";
import "./faq.css";
export function Faq() {
  return (
    <section className="faq-section" aria-labelledby="faq-title">
      <Container>
        <div className="faq-layout">
          <div>
            <p className="marketing-eyebrow faq-eyebrow">
              Frequently asked questions
            </p>
            <h2 className="type-h2" id="faq-title">
              Good questions. Clear answers.
            </h2>
          </div>
          <FaqAccordion />
        </div>
      </Container>
    </section>
  );
}
