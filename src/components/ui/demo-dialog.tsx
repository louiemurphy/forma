"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import "./demo-dialog.css";

type Plan = "personal" | "team";
type Mode = { kind: "interest"; plan: Plan } | { kind: "signin" };
type DemoContextValue = { open: (mode: Mode) => void };
const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode | null>(null);
  return (
    <DemoContext.Provider value={{ open: setMode }}>
      {children}
      {mode && <DemoDialog mode={mode} onClose={() => setMode(null)} />}
    </DemoContext.Provider>
  );
}

export function DemoTrigger({
  kind = "interest",
  plan = "personal",
  className = "",
  size = "md",
  children = "Get started",
  onActivate,
}: {
  kind?: "interest" | "signin";
  plan?: Plan;
  className?: string;
  size?: "md" | "lg";
  children?: ReactNode;
  onActivate?: () => void;
}) {
  const context = useContext(DemoContext);
  if (!context) throw new Error("DemoTrigger requires DemoProvider");
  if (kind === "signin")
    return (
      <button
        type="button"
        className={className}
        onClick={() => {
          onActivate?.();
          context.open({ kind: "signin" });
        }}
      >
        {children}
      </button>
    );
  return (
    <Button
      size={size}
      className={className}
      onClick={() => {
        onActivate?.();
        context.open({ kind: "interest", plan });
      }}
    >
      {children} <ArrowRight size={16} aria-hidden="true" />
    </Button>
  );
}

function DemoDialog({ mode, onClose }: { mode: Mode; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [closing, setClosing] = useState(false);
  useEffect(() => {
    const node = dialog.current;
    if (node && !node.open) node.showModal();
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);
  function closeDialog() {
    if (closeTimer.current || !dialog.current?.open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.current.close();
      return;
    }
    setClosing(true);
    closeTimer.current = setTimeout(() => dialog.current?.close(), 180);
  }
  return (
    <dialog
      ref={dialog}
      className="demo-dialog"
      data-closing={closing || undefined}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        closeDialog();
      }}
      aria-labelledby="demo-title"
      aria-describedby="demo-description"
    >
      <div className="demo-dialog-header">
        <p className="type-meta">FORMA / PORTFOLIO DEMO</p>
        <button
          type="button"
          className="demo-close"
          aria-label="Close dialog"
          onClick={closeDialog}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      {mode.kind === "signin" ? (
        <>
          <h2 id="demo-title" className="type-h3">
            Explore the sample workspace.
          </h2>
          <p id="demo-description">
            Sign in is not available in this portfolio demo. Authentication is
            not implemented.
          </p>
          <a
            href="#product"
            className="button button-primary button-md demo-explore"
            onClick={closeDialog}
          >
            Explore the product <ArrowRight size={16} aria-hidden="true" />
          </a>
        </>
      ) : submitted ? (
        <>
          <h2 id="demo-title" className="type-h3">
            Thank you.
          </h2>
          <p id="demo-description" role="status">
            Thanks for exploring Forma. This is a portfolio demo, and no account
            has been created.
          </p>
          <Button autoFocus onClick={closeDialog}>
            Close
          </Button>
        </>
      ) : (
        <>
          <h2 id="demo-title" className="type-h3">
            Explore Forma.
          </h2>
          <p id="demo-description">
            This is a portfolio demonstration. No information is transmitted to
            a server or saved.
          </p>
          <form
            className="demo-form"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <div>
              <Label htmlFor="demo-name">Full name</Label>
              <Input
                id="demo-name"
                name="name"
                autoComplete="name"
                required
                pattern=".*\S.*"
                title="Enter your full name."
              />
            </div>
            <div>
              <Label htmlFor="demo-email">Email address</Label>
              <Input
                id="demo-email"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </div>
            <div>
              <Label htmlFor="demo-plan">Plan</Label>
              <select
                id="demo-plan"
                name="plan"
                className="input"
                defaultValue={mode.plan}
              >
                <option value="personal">Personal</option>
                <option value="team">Team</option>
              </select>
            </div>
            <Button type="submit">
              Submit <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </form>
        </>
      )}
    </dialog>
  );
}
