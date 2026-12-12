"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "motion";
import { documents, initialTasks, meetings } from "./data/mock-data";
import { WorkspaceShell } from "./components/workspace-shell";
import { OverviewView } from "./views/overview-view";
import { MeetingsView } from "./views/meetings-view";
import { DocumentsView } from "./views/documents-view";
import { TasksView, type TaskFilter } from "./views/tasks-view";
import type { SearchResult, WorkspaceView } from "./types";
import { SearchView } from "./views/search-view";
import "./components/workspace.css";

export function Workspace() {
  const [view, setView] = useState<WorkspaceView>("overview");
  const [tasks, setTasks] = useState(initialTasks);
  const [meetingId, setMeetingId] = useState<string | null>(null);
  const [documentId, setDocumentId] = useState<string | null>(null);
  const [taskId, setTaskId] = useState<string | null>(null);
  const [filter, setFilter] = useState<TaskFilter>("All");
  const [query, setQuery] = useState("");
  const contentRef = useRef<HTMLDivElement>(null);
  const shouldFocus = useRef(false);
  const hasMounted = useRef(false);
  function changeView(next: WorkspaceView) {
    shouldFocus.current = true;
    setView(next);
    setMeetingId(null);
    setDocumentId(null);
    setTaskId(null);
    setQuery("");
  }
  function toggleTask(id: string) {
    if (view === "overview" || (view === "tasks" && filter !== "All")) {
      shouldFocus.current = true;
    }
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }
  function openMeeting(id: string) {
    shouldFocus.current = true;
    setMeetingId(id);
    setView("meetings");
    setQuery("");
  }
  function openDocument(id: string) {
    shouldFocus.current = true;
    setDocumentId(id);
    setView("documents");
    setQuery("");
  }
  const term = query.trim().toLowerCase();
  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    if (
      !contentRef.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const animation = animate(
      contentRef.current,
      { opacity: [0.9, 1] },
      { duration: 0.2, ease: "easeOut" },
    );
    return () => animation.complete();
  }, [view, meetingId, documentId, taskId]);
  useEffect(() => {
    if (shouldFocus.current && !term) {
      contentRef.current?.focus();
      shouldFocus.current = false;
    }
  }, [view, meetingId, documentId, taskId, term, tasks]);
  const results: SearchResult[] = term
    ? [
        ...meetings
          .filter((item) =>
            `${item.title} ${item.summary.text}`.toLowerCase().includes(term),
          )
          .map((item) => ({
            type: "meeting" as const,
            id: item.id,
            title: item.title,
            description: item.summary.text,
          })),
        ...documents
          .filter((item) =>
            `${item.title} ${item.excerpt}`.toLowerCase().includes(term),
          )
          .map((item) => ({
            type: "document" as const,
            id: item.id,
            title: item.title,
            description: item.excerpt,
          })),
        ...tasks
          .filter((item) => item.title.toLowerCase().includes(term))
          .map((item) => ({
            type: "task" as const,
            id: item.id,
            title: item.title,
            description: `Due ${item.due} · ${item.completed ? "Completed" : "Open"}`,
          })),
      ]
    : [];
  function selectResult(result: SearchResult) {
    if (result.type === "meeting") openMeeting(result.id);
    else if (result.type === "document") openDocument(result.id);
    else {
      shouldFocus.current = true;
      setView("tasks");
      setTaskId(result.id);
      setFilter("All");
      setQuery("");
    }
  }
  return (
    <WorkspaceShell
      contentRef={contentRef}
      view={view}
      onView={changeView}
      query={query}
      onQuery={setQuery}
    >
      {term ? (
        <SearchView query={query} results={results} onSelect={selectResult} />
      ) : (
        <>
          {view === "overview" && (
            <OverviewView
              tasks={tasks}
              onToggle={toggleTask}
              onMeeting={openMeeting}
              onDocument={openDocument}
              onTasks={() => changeView("tasks")}
            />
          )}
          {view === "meetings" && (
            <MeetingsView
              selectedId={meetingId}
              onSelect={(id) => {
                shouldFocus.current = true;
                setMeetingId(id);
              }}
              tasks={tasks}
              onToggle={toggleTask}
            />
          )}
          {view === "documents" && (
            <DocumentsView
              selectedId={documentId}
              onSelect={(id) => {
                shouldFocus.current = true;
                setDocumentId(id);
              }}
            />
          )}
          {view === "tasks" && (
            <TasksView
              tasks={tasks}
              onToggle={toggleTask}
              filter={filter}
              onFilter={setFilter}
              selectedId={taskId}
            />
          )}
        </>
      )}
    </WorkspaceShell>
  );
}
