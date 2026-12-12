import { Container } from "@/components/ui/container";
import { DemoTrigger } from "@/components/ui/demo-dialog";
import { Logo } from "./logo";
import "./footer.css";

export function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo id="footer-logo" />
            <p className="footer-tagline">Your work, in focus.</p>
            <p>A clearer way to work, think, and move forward.</p>
          </div>
          <nav aria-label="Footer product navigation">
            <h2>Product</h2>
            <a href="#hero-title">Overview</a>
            <a href="#how-it-works">How it works</a>
            <a href="#integrations">Integrations</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <nav aria-label="Footer explore navigation">
            <h2>Explore</h2>
            <a href="#product">Interactive demo</a>
            <a href="#faq-title">FAQ</a>
            <DemoTrigger className="footer-trigger" />
          </nav>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Forma — A portfolio concept</p>
          <a href="#">Back to top ↑</a>
          <p className="footer-disclosure">
            An independent product design and frontend development project. No
            live AI, subscriptions, or external integrations.
          </p>
        </div>
      </Container>
    </footer>
  );
}
