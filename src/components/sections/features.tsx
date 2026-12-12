import { Container } from "@/components/ui/container";
import { MeetingSummary } from "./feature-visuals/meeting-summary";
import { DocumentSearch } from "./feature-visuals/document-search";
import { ActionWorkflow } from "./feature-visuals/action-workflow";
import "./features.css";

export function Features() {
  return (
    <section className="features" aria-labelledby="features-title">
      <Container>
        <div className="features-intro">
          <div>
            <p className="feature-eyebrow marketing-eyebrow">
              A clearer way forward
            </p>
            <h2 id="features-title" className="type-h2">
              Everything you need to move work forward.
            </h2>
          </div>
          <p>
            Forma brings conversations, knowledge, and action into one connected
            workspace.
          </p>
        </div>
        <div className="feature-row">
          <div className="feature-copy">
            <p className="feature-eyebrow marketing-eyebrow">
              Meeting intelligence
            </p>
            <h3 className="type-h2">Every conversation, a clear next step.</h3>
            <p>
              Bring clarity to meetings with organized summaries, captured
              decisions, and action items that don&apos;t get lost in the
              conversation.
            </p>
            <ul>
              <li>Review concise meeting summaries.</li>
              <li>Keep important decisions in context.</li>
              <li>Connect action items to your workspace tasks.</li>
            </ul>
            <a href="#product" className="feature-link">
              Explore the interactive demo <span aria-hidden="true">→</span>
            </a>
          </div>
          <MeetingSummary />
        </div>
        <div className="feature-row feature-row-reverse">
          <div className="feature-copy">
            <p className="feature-eyebrow marketing-eyebrow">Smart documents</p>
            <h3 className="type-h2">Find what matters. Faster.</h3>
            <p>
              Bring scattered knowledge into one organized workspace, so the
              information you need is easier to find and understand.
            </p>
            <ul>
              <li>Keep related documents together.</li>
              <li>Find relevant information through workspace search.</li>
              <li>Review important context without switching between tools.</li>
            </ul>
            <a href="#product" className="feature-link">
              Explore the interactive demo <span aria-hidden="true">→</span>
            </a>
          </div>
          <DocumentSearch />
        </div>
        <div className="feature-row feature-row-workflow">
          <div className="feature-copy">
            <p className="feature-eyebrow marketing-eyebrow">
              Actionable workflows
            </p>
            <h3 className="type-h2">From decisions to done.</h3>
            <p>
              Turn important conversations into clear next steps. Keep
              decisions, responsibilities, and progress connected in one place.
            </p>
            <ul>
              <li>Connect meeting decisions to actionable tasks.</li>
              <li>Keep upcoming priorities visible.</li>
              <li>Track completed and outstanding work.</li>
            </ul>
            <a href="#product" className="feature-link">
              Explore the interactive demo <span aria-hidden="true">→</span>
            </a>
          </div>
          <ActionWorkflow />
        </div>
      </Container>
    </section>
  );
}
