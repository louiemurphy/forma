export type WorkspaceView = "overview" | "meetings" | "documents" | "tasks";
export type TaskPriority = "High" | "Medium" | "Low";
export type WorkspaceUser = {
  id: string;
  name: string;
  role: string;
  initials: string;
};
export type Workspace = { id: string; name: string; userId: string };
export type MeetingSummary = { text: string };
export type MeetingDecision = { id: string; text: string };
export type Meeting = {
  id: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  participantIds: string[];
  summary: MeetingSummary;
  decisions: MeetingDecision[];
};
export type Document = {
  id: string;
  title: string;
  category: string;
  updated: string;
  excerpt: string;
  content: string[];
  ownerId: string;
};
export type Task = {
  id: string;
  title: string;
  due: string;
  priority: TaskPriority;
  completed: boolean;
  assigneeId: string;
  meetingId?: string;
};
export type SearchResult = {
  type: "meeting" | "document" | "task";
  id: string;
  title: string;
  description: string;
};
