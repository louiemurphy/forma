"use client";

import { useEffect, useRef, useState } from "react";
import { DemoTrigger } from "@/components/ui/demo-dialog";
import { navigationItems } from "./navigation-links";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    function onResize(event: MediaQueryListEvent) {
      if (event.matches) {
        if (
          panelRef.current?.contains(document.activeElement) ||
          document.activeElement === toggleRef.current
        ) {
          document.getElementById("forma-home")?.focus();
        }
        setOpen(false);
      }
    }
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, []);

  function closeAndRestoreFocus() {
    setOpen(false);
    toggleRef.current?.focus();
  }

  return (
    <div
      className="mobile-navigation"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          closeAndRestoreFocus();
        }
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        className="menu-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        <span className="menu-icon" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>
      <div
        ref={panelRef}
        id="mobile-menu"
        className={`mobile-panel ${open ? "is-open" : ""}`}
        inert={!open}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile navigation" className="mobile-panel-inner">
          <div className="mobile-links">
            {navigationItems.map((item) => (
              <a
                key={item.destination}
                href={item.destination}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mobile-actions">
            <DemoTrigger
              kind="signin"
              className="mobile-signin"
              onActivate={closeAndRestoreFocus}
            >
              Sign in
            </DemoTrigger>
            <DemoTrigger
              className="header-cta"
              onActivate={closeAndRestoreFocus}
            />
          </div>
        </nav>
      </div>
    </div>
  );
}
