"use client";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const questions = [
  [
    "What is Forma?",
    "Forma is a fictional productivity platform presented as a portfolio concept. The workspace on this page uses sample data.",
  ],
  [
    "How does Forma use AI?",
    "The concept explores AI-assisted organization. This demo does not run live AI or process your content.",
  ],
  [
    "Can I connect my existing tools?",
    "The integrations shown are illustrative; no external tools are connected in this demo.",
  ],
  [
    "Can I try Forma before subscribing?",
    "You can explore the sample workspace on this page. Subscriptions are not available.",
  ],
  [
    "Is Forma available for teams?",
    "Team features are part of the concept; there is no live team service in this demo.",
  ],
  [
    "Is my information stored or processed?",
    "The interest form runs in your browser. It does not transmit or save your information.",
  ],
];
export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="faq-list">
      {questions.map(([question, answer], index) => {
        const expanded = open === index;
        return (
          <div className="faq-item" key={question}>
            <h3>
              <button
                type="button"
                id={`faq-trigger-${index}`}
                aria-expanded={expanded}
                aria-controls={`faq-panel-${index}`}
                onClick={() => setOpen(expanded ? null : index)}
              >
                {question}
                {expanded ? (
                  <Minus size={20} strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <Plus size={20} strokeWidth={1.8} aria-hidden="true" />
                )}
              </button>
            </h3>
            <div
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-trigger-${index}`}
              className={`faq-answer${expanded ? " is-open" : ""}`}
              inert={!expanded}
            >
              <div>
                <p>{answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
