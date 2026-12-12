import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Divider } from "@/components/ui/divider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Section } from "@/components/ui/section";
import "./preview.css";

export const metadata: Metadata = {
  title: "Design system | Forma",
  robots: { index: false, follow: false },
};

const colors = [
  ["Canvas", "--canvas", "#FFFFFF"],
  ["Neutral surface", "--warm", "#F1F5F9"],
  ["Midnight navy", "--foreground", "#0B192C"],
  ["Muted foreground", "--muted", "#475569"],
  ["Sky blue", "--accent", "#38BDF8"],
  ["Border", "--border", "#E2E8F0"],
  ["Deep ocean", "--ocean", "#142D4E"],
  ["Accessible blue", "--accent-strong", "#075985"],
];
const sizes = [
  ["Display", "type-display"],
  ["Heading 1", "type-h1"],
  ["Heading 2", "type-h2"],
  ["Heading 3", "type-h3"],
  ["Heading 4", "type-h4"],
  ["Body large", "type-body-lg"],
  ["Body", ""],
  ["Small", "type-small"],
  ["Caption", "type-caption"],
  ["Metadata", "type-meta"],
];

export default function DesignSystemPage() {
  return (
    <main className="preview">
      <Container>
        <header className="preview-header">
          <span className="preview-wordmark">
            forma<span>.</span>
          </span>
          <span className="type-meta">Foundation / 01</span>
        </header>
        <div className="preview-intro">
          <p className="type-meta eyebrow">Forma design system · v1.0</p>
          <h1 className="type-display">
            A little more
            <br />
            room to think.
          </h1>
          <div className="intro-bottom">
            <p className="type-body-lg">
              A considered foundation for a calmer, clearer way to work.
            </p>
            <p className="type-meta">
              Visual language
              <br />& component reference
            </p>
          </div>
        </div>
        <Divider />
        <Section className="preview-section" aria-labelledby="color-title">
          <div className="section-heading">
            <div>
              <p className="type-meta eyebrow">01 / Color</p>
              <h2 id="color-title" className="type-h2">
                A quieter palette.
              </h2>
            </div>
            <p>
              Midnight navy and clean neutrals establish the foundation; sky
              blue adds emphasis where it matters.
            </p>
          </div>
          <div className="swatch-grid">
            {colors.map(([name, token, hex], index) => (
              <div className="swatch" key={token}>
                <div className={`swatch-color swatch-${index}`} />
                <div className="swatch-info">
                  <strong>{name}</strong>
                  <span className="type-meta">
                    {token}
                    <br />
                    {hex}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Section>
        <Divider />
        <Section className="preview-section" aria-labelledby="type-title">
          <div className="section-heading">
            <div>
              <p className="type-meta eyebrow">02 / Typography</p>
              <h2 id="type-title" className="type-h2">
                Words with character.
              </h2>
            </div>
            <p>
              Editorial expression meets practical clarity. The hierarchy makes
              space for both.
            </p>
          </div>
          <div className="font-specimens">
            <div>
              <p className="type-meta">01 / Instrument Serif</p>
              <p className="font-editorial specimen-serif">
                A thoughtful rhythm
              </p>
              <span className="type-small">Optional editorial accent</span>
            </div>
            <div>
              <p className="type-meta">02 / Geist Sans</p>
              <p className="specimen-sans">Clarity in the details.</p>
              <span className="type-small">
                Headings, interface & body copy
              </span>
            </div>
            <div>
              <p className="type-meta">03 / Geist Mono</p>
              <p className="specimen-mono">Aa 0123456789</p>
              <span className="type-small">Metadata & technical labels</span>
            </div>
          </div>
          <div className="type-list">
            {sizes.map(([label, className]) => (
              <div className="type-row" key={label}>
                <span className="type-meta">{label}</span>
                <span className={className}>
                  {label === "Metadata"
                    ? "Updated just now"
                    : "Make space for good work."}
                </span>
              </div>
            ))}
          </div>
        </Section>
        <Divider />
        <Section className="preview-section" aria-labelledby="controls-title">
          <div className="section-heading">
            <div>
              <p className="type-meta eyebrow">03 / Controls</p>
              <h2 id="controls-title" className="type-h2">
                Made to be used.
              </h2>
            </div>
            <p>
              Clear actions, comfortable targets, and visible focus. Try
              navigating these controls with a keyboard.
            </p>
          </div>
          <div className="control-layout">
            <div className="control-group">
              <h3 className="type-meta">Variants</h3>
              <div className="button-row">
                <Button>Primary action</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Text action</Button>
              </div>
              <h3 className="type-meta">Sizes</h3>
              <div className="button-row">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
              <h3 className="type-meta">States</h3>
              <div className="button-row">
                <Button disabled>Disabled</Button>
                <Button loading>Saving</Button>
                <Button variant="secondary">Focus with Tab</Button>
              </div>
              <p className="type-small control-note">
                Hover, press, or tab to inspect interactive states.
              </p>
            </div>
            <div className="field-demo">
              <p className="type-meta">Form field / default</p>
              <Label htmlFor="project-name">Project name</Label>
              <Input
                id="project-name"
                placeholder="e.g. Spring planning"
                aria-describedby="project-help"
              />
              <p id="project-help" className="type-small">
                A clear name helps everyone find their work.
              </p>
              <Label htmlFor="workspace-id">Workspace ID</Label>
              <Input id="workspace-id" value="forma-studio" disabled readOnly />
            </div>
          </div>
        </Section>
        <Divider />
        <Section className="preview-section" aria-labelledby="space-title">
          <div className="section-heading">
            <div>
              <p className="type-meta eyebrow">04 / Foundations</p>
              <h2 id="space-title" className="type-h2">
                Structure, with space.
              </h2>
            </div>
            <p>
              A four-pixel rhythm, restrained corners, and generous section
              spacing keep the interface composed.
            </p>
          </div>
          <div className="foundation-grid">
            <div>
              <h3 className="type-meta">Spacing / 4px base</h3>
              <div className="spacing-list">
                {[4, 8, 12, 16, 24, 32, 48, 64].map((n) => (
                  <div className="spacing-row" key={n}>
                    <span className="type-meta">
                      {String(n).padStart(2, "0")}
                    </span>
                    <span className={`spacing-bar space-${n}`} />
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="type-meta">Radius / px</h3>
              <div className="radius-row">
                <div>
                  <span className="radius-example radius-small" />
                  <span className="type-meta">Small / 4</span>
                </div>
                <div>
                  <span className="radius-example radius-medium" />
                  <span className="type-meta">Medium / 8</span>
                </div>
                <div>
                  <span className="radius-example radius-large" />
                  <span className="type-meta">Large / 12</span>
                </div>
              </div>
              <div className="layout-note">
                <p className="type-meta">Layout / responsive</p>
                <p>
                  Max width 1280px. The outer margins of this page demonstrate
                  the container; each numbered block demonstrates section
                  spacing. A 12-column grid is available as a guide, not a
                  requirement.
                </p>
              </div>
            </div>
          </div>
        </Section>
        <Divider />
        <Section className="preview-section" aria-labelledby="sample-title">
          <div className="section-heading">
            <div>
              <p className="type-meta eyebrow">05 / In context</p>
              <h2 id="sample-title" className="type-h2">
                The details, together.
              </h2>
            </div>
            <p>
              A small product moment shows how these foundations can make
              everyday work feel more considered.
            </p>
          </div>
          <div className="product-stage">
            <article className="product-card">
              <div className="product-top">
                <span className="type-meta">Workspace / Planning</span>
                <span className="product-status">In progress</span>
              </div>
              <h3>Spring launch plan</h3>
              <p>Bring the team together around the next release.</p>
              <Divider />
              <div className="task-row">
                <span className="task-check done" aria-hidden="true">
                  ✓
                </span>
                <span>Define launch priorities</span>
                <span className="task-date">Done</span>
              </div>
              <div className="task-row">
                <span className="task-check" aria-hidden="true" />
                <span>Review the project brief</span>
                <span className="task-date">Mar 18</span>
              </div>
              <div className="task-row">
                <span className="task-check" aria-hidden="true" />
                <span>Share with the team</span>
                <span className="task-date">Mar 21</span>
              </div>
              <div className="product-footer">
                <span>3 tasks · 1 complete</span>
                <Button variant="secondary" size="sm">
                  Open project
                </Button>
              </div>
            </article>
          </div>
        </Section>
        <footer className="preview-footer">
          <span className="preview-wordmark">
            forma<span>.</span>
          </span>
          <span className="type-meta">Design system / End of reference</span>
        </footer>
      </Container>
    </main>
  );
}
