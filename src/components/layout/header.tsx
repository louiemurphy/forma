import { Container } from "@/components/ui/container";
import { DemoTrigger } from "@/components/ui/demo-dialog";
import { Logo } from "./logo";
import { MobileNavigation } from "./mobile-navigation";
import { navigationItems } from "./navigation-links";
import "./header.css";

export function Header() {
  return (
    <header className="site-header">
      <Container className="header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigationItems.map((item) => (
            <a href={item.destination} key={item.destination}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="desktop-actions">
          <DemoTrigger kind="signin" className="header-signin">
            Sign in
          </DemoTrigger>
          <DemoTrigger />
        </div>
        <MobileNavigation />
      </Container>
    </header>
  );
}
