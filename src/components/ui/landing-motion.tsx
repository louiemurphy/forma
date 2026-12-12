"use client";

import { useEffect } from "react";
import { animate, inView } from "motion";

// Content is visible in the server HTML; motion is a progressive enhancement.
export function LandingMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const active: ReturnType<typeof animate>[] = [];
    const stops: (() => void)[] = [];
    const reveal = (element: Element, delay = 0) => {
      if (element.contains(document.activeElement)) return;
      active.push(
        animate(
          element,
          {
            opacity: [0.86, 1],
            transform: ["translateY(14px)", "translateY(0px)"],
          },
          { duration: 0.5, delay, ease: "easeOut" },
        ),
      );
    };
    const hero = [
      ".hero-eyebrow",
      ".hero-title",
      ".hero-copy",
      ".hero-actions",
      ".product-preview .workspace-frame",
    ];
    hero.forEach((selector, index) => {
      const element = document.querySelector(selector);
      if (element) reveal(element, index * 0.07);
    });

    const groups = [
      ".integration-icon-slot",
      ".problem-intro, .problem-list",
      ".feature-row",
      ".how-steps > li",
      ".pricing-plan",
      ".faq-layout > div:first-child",
      ".final-cta > .container",
    ];
    groups.forEach((selector) => {
      document.querySelectorAll(selector).forEach((element, index) => {
        stops.push(
          inView(
            element,
            () => {
              if (!reducedMotion.matches)
                reveal(element, Math.min(index * 0.07, 0.21));
            },
            { amount: 0.15 },
          ),
        );
      });
    });
    const stopMotion = () => {
      if (reducedMotion.matches)
        active.forEach((animation) => animation.complete());
    };
    reducedMotion.addEventListener("change", stopMotion);
    return () => {
      reducedMotion.removeEventListener("change", stopMotion);
      stops.forEach((stop) => stop());
      active.forEach((animation) => animation.complete());
    };
  }, []);
  return null;
}
