import Image from "next/image";
import { FileText, CalendarDays, ListChecks } from "lucide-react";
import { Container } from "@/components/ui/container";
import "./how-it-works.css";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="how-section"
      aria-labelledby="how-title"
    >
      <Container>
        <div className="how-intro">
          <div>
            <p className="how-eyebrow marketing-eyebrow">How it works</p>
            <h2 id="how-title" className="type-h2">
              Less organizing. More moving forward.
            </h2>
          </div>
          <p>A simpler way to turn everyday work into meaningful progress.</p>
        </div>
        <ol className="how-steps">
          <li>
            <p className="how-step-number marketing-eyebrow">Step 1</p>
            <h3>Connect your workspace.</h3>
            <p className="how-step-copy">
              Bring meetings, documents, and team knowledge together in one
              organized workspace.
            </p>
            <figure
              className="how-visual connect-visual"
              aria-label="Illustration of meetings, documents, and tasks grouped in a sample Forma workspace"
            >
              <div className="source-list">
                <span>
                  <CalendarDays
                    size={16}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />{" "}
                  Meetings
                </span>
                <span>
                  <FileText size={16} strokeWidth={1.7} aria-hidden="true" />{" "}
                  Documents
                </span>
                <span>
                  <ListChecks size={16} strokeWidth={1.7} aria-hidden="true" />{" "}
                  Tasks
                </span>
              </div>
              <span className="source-line" aria-hidden="true" />
              <div className="source-target">
                <Image
                  src="/brand/forma-mark.svg"
                  alt=""
                  width={24}
                  height={24}
                />
                <span>
                  <strong>Studio North</strong>
                  <small>Sample workspace</small>
                </span>
              </div>
            </figure>
          </li>
          <li>
            <p className="how-step-number marketing-eyebrow">Step 2</p>
            <h3>Make sense of the details.</h3>
            <p className="how-step-copy">
              Keep important context, decisions, and priorities clear, without
              searching through scattered information.
            </p>
            <figure
              className="how-visual organize-visual"
              aria-label="Sample notes grouped into summary, decisions, and action items"
            >
              <p className="how-visual-label">Product design weekly sync</p>
              <div>
                <span>1</span>
                <strong>Meeting summary</strong>
                <small>Onboarding feedback reviewed</small>
              </div>
              <div>
                <span>2</span>
                <strong>Key decisions</strong>
                <small>Three focused setup steps</small>
              </div>
              <div>
                <span>3</span>
                <strong>Action items</strong>
                <small>Review feedback and update requirements</small>
              </div>
            </figure>
          </li>
          <li>
            <p className="how-step-number marketing-eyebrow">Step 3</p>
            <h3>Turn clarity into progress.</h3>
            <p className="how-step-copy">
              Translate decisions into actionable next steps and keep meaningful
              work moving forward.
            </p>
            <figure
              className="how-visual progress-visual"
              aria-label="Illustrative sample tasks showing one completed and one open"
            >
              <p className="how-visual-label">Sample tasks</p>
              <div className="how-task">
                <span className="status-done" aria-hidden="true" />
                <div>
                  <strong>Share meeting decisions</strong>
                  <small>Completed · Oct 6</small>
                </div>
              </div>
              <div className="how-task">
                <span className="status-open" aria-hidden="true" />
                <div>
                  <strong>Review onboarding feedback</strong>
                  <small>Open · Due Oct 8</small>
                </div>
              </div>
              <p className="how-visual-note">Illustrative task status</p>
            </figure>
          </li>
        </ol>
        <div className="how-bottom">
          <p>
            Illustrative workflow. Explore the sample workspace to try the
            available demo features.
          </p>
          <a href="#product" className="feature-link">
            Explore the interactive workspace <span aria-hidden="true">→</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
