import { Container } from "@/components/ui/container";
import Image from "next/image";
import "./integrations.css";

type Integration = { name: string; description: string; icon: string };

const integrations: Integration[] = [
  {
    name: "Slack",
    description: "Team conversations",
    icon: "/brand/integrations/slack.svg",
  },
  {
    name: "Notion",
    description: "Workspace knowledge",
    icon: "/brand/integrations/notion.svg",
  },
  {
    name: "Google Drive",
    description: "Documents and files",
    icon: "/brand/integrations/google-drive.svg",
  },
  {
    name: "Linear",
    description: "Issues and project tasks",
    icon: "/brand/integrations/linear.svg",
  },
  {
    name: "Google Calendar",
    description: "Meetings and schedules",
    icon: "/brand/integrations/google-calendar.svg",
  },
  {
    name: "Figma",
    description: "Design collaboration",
    icon: "/brand/integrations/figma.svg",
  },
];

export function Integrations() {
  return (
    <section
      id="integrations"
      className="integrations"
      aria-labelledby="integrations-title"
    >
      <Container>
        <div className="integrations-intro">
          <div>
            <p className="integrations-eyebrow marketing-eyebrow">
              Integrations
            </p>
            <h2 id="integrations-title" className="type-h2">
              Built around the tools you already use.
            </h2>
          </div>
          <div className="integrations-copy">
            <p>
              A connected workspace, designed to fit into your team&apos;s
              existing workflow.
            </p>
            <p className="integrations-disclosure">
              Illustrative integrations. Not connected in this demo; no official
              partnerships or endorsements are implied.
            </p>
          </div>
        </div>
        <ul
          className="integrations-list"
          aria-label="Illustrative integrations"
        >
          {integrations.map((integration) => (
            <li key={integration.name}>
              <span className="integration-icon-slot" aria-hidden="true">
                <Image
                  className={`integration-icon${integration.name === "Figma" ? " integration-icon-figma" : ""}`}
                  src={integration.icon}
                  alt=""
                  width={36}
                  height={36}
                />
              </span>
              <span className="integration-name">{integration.name}</span>
              <span className="integration-description">
                {integration.description}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
