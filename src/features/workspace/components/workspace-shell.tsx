import {
  CalendarDays,
  CheckSquare2,
  FileText,
  LayoutGrid,
  Search,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode, RefObject } from "react";
import type { WorkspaceView } from "../types";
import { workspace, users } from "../data/mock-data";

const nav = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "meetings", label: "Meetings", icon: CalendarDays },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "tasks", label: "Tasks", icon: CheckSquare2 },
] as const;

type Props = {
  contentRef: RefObject<HTMLDivElement | null>;
  view: WorkspaceView;
  onView: (view: WorkspaceView) => void;
  query: string;
  onQuery: (value: string) => void;
  children: ReactNode;
};
export function WorkspaceShell({
  contentRef,
  view,
  onView,
  query,
  onQuery,
  children,
}: Props) {
  const currentUser = users.find((user) => user.id === workspace.userId)!;
  return (
    <div className="workspace-frame">
      <div className="workspace-titlebar">
        <div className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span>forma / workspace</span>
        <span className="sample-label">Sample workspace</span>
      </div>
      <div className="workspace-body">
        <aside className="workspace-sidebar">
          <div className="workspace-identity">
            <Image src="/brand/forma-mark.svg" alt="" width={25} height={25} />
            <div>
              <strong>{workspace.name}</strong>
              <span>Team workspace</span>
            </div>
          </div>
          <p className="workspace-nav-label">Workspace</p>
          <nav className="workspace-nav" aria-label="Workspace views">
            {nav.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                className={view === id ? "is-current" : ""}
                aria-current={view === id ? "page" : undefined}
                onClick={() => onView(id)}
              >
                <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
          <div className="workspace-profile">
            <span className="avatar">{currentUser.initials}</span>
            <div>
              <strong>{currentUser.name}</strong>
              <span>Product designer</span>
            </div>
          </div>
        </aside>
        <div className="workspace-main">
          <div className="workspace-toolbar">
            <span>
              Workspace <span className="toolbar-slash">/</span>{" "}
              <strong>{nav.find((item) => item.id === view)?.label}</strong>
            </span>
            <div className="workspace-search">
              <Search size={16} strokeWidth={1.7} aria-hidden="true" />
              <label className="sr-only" htmlFor="workspace-search">
                Search workspace
              </label>
              <input
                id="workspace-search"
                type="search"
                placeholder="Search workspace"
                value={query}
                onChange={(event) => onQuery(event.target.value)}
              />
              {query && (
                <button
                  type="button"
                  className="clear-search"
                  aria-label="Clear search"
                  onClick={() => onQuery("")}
                >
                  ×
                </button>
              )}
            </div>
          </div>
          <div ref={contentRef} tabIndex={-1} className="workspace-content">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
