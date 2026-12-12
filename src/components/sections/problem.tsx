import { Container } from "@/components/ui/container";
import "./problem.css";

const problems = [
  {
    title: "Scattered information",
    text: "Important context gets buried across documents, conversations, and disconnected tools.",
  },
  {
    title: "Lost decisions",
    text: "Meeting discussions are easy to forget when decisions aren't captured clearly.",
  },
  {
    title: "Unclear next steps",
    text: "Without a clear connection between decisions and tasks, meaningful work gets delayed.",
  },
];

export function Problem() {
  return (
    <section className="problem-section" aria-labelledby="problem-title">
      <Container>
        <div className="problem-intro">
          <div>
            <p className="problem-eyebrow marketing-eyebrow">The problem</p>
            <h2 id="problem-title" className="problem-title type-h1">
              Work shouldn&apos;t feel like work about work.
            </h2>
          </div>
          <p className="problem-lede">
            Meetings create decisions. Documents hold knowledge. Tasks move
            things forward. But when everything lives in different places,
            staying organized becomes a job of its own.
          </p>
        </div>
        <ol className="problem-list">
          {problems.map((problem, index) => (
            <li key={problem.title}>
              <span className="problem-number marketing-eyebrow">{index + 1}</span>
              <h3>{problem.title}</h3>
              <p>{problem.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
