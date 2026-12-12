import type {
  Document,
  Meeting,
  Task,
  Workspace,
  WorkspaceUser,
} from "../types";

export const workspace: Workspace = {
  id: "studio-north",
  name: "Studio North",
  userId: "izzy",
};
export const users: WorkspaceUser[] = [
  { id: "izzy", name: "Izzy", role: "Product designer", initials: "IZ" },
  { id: "maya", name: "Maya Chen", role: "Product lead", initials: "MC" },
  { id: "jordan", name: "Jordan Lee", role: "Engineer", initials: "JL" },
  { id: "sam", name: "Sam Rivera", role: "Researcher", initials: "SR" },
];
export const meetings: Meeting[] = [
  {
    id: "weekly",
    title: "Product design weekly sync",
    date: "Oct 7, 2026",
    time: "9:30 AM",
    duration: "30 min",
    participantIds: ["izzy", "maya", "sam"],
    summary: {
      text: "The team reviewed onboarding feedback and agreed to simplify the first-run flow before the Q4 launch.",
    },
    decisions: [
      { id: "weekly-1", text: "Reduce the setup flow to three focused steps." },
      {
        id: "weekly-2",
        text: "Validate the revised flow with five research participants.",
      },
    ],
  },
  {
    id: "launch",
    title: "Q4 launch planning",
    date: "Oct 5, 2026",
    time: "2:00 PM",
    duration: "45 min",
    participantIds: ["izzy", "maya", "jordan"],
    summary: {
      text: "Launch scope is set around the new onboarding experience, with a stakeholder review scheduled for next week.",
    },
    decisions: [
      {
        id: "launch-1",
        text: "Keep the first release focused on onboarding and workspace setup.",
      },
      {
        id: "launch-2",
        text: "Share the launch checklist before the stakeholder review.",
      },
    ],
  },
  {
    id: "handoff",
    title: "Engineering handoff",
    date: "Oct 2, 2026",
    time: "11:00 AM",
    duration: "40 min",
    participantIds: ["izzy", "jordan"],
    summary: {
      text: "Design and engineering aligned on mobile navigation behavior and the remaining accessibility details.",
    },
    decisions: [
      {
        id: "handoff-1",
        text: "Use the compact navigation pattern for narrow screens.",
      },
    ],
  },
];
export const documents: Document[] = [
  {
    id: "requirements",
    title: "Product requirements",
    category: "Product",
    updated: "Oct 7, 2026",
    ownerId: "maya",
    excerpt: "Scope and acceptance criteria for the Q4 onboarding release.",
    content: [
      "The Q4 release helps new teams set up their workspace and reach their first useful outcome with fewer decisions.",
      "The first-run flow will include three steps: create a workspace, invite collaborators, and bring in the first project. Each step must be keyboard accessible and easy to revisit.",
      "Before handoff, the team will validate the revised flow against the onboarding research and document any open questions.",
    ],
  },
  {
    id: "brand",
    title: "Brand guidelines",
    category: "Design",
    updated: "Oct 6, 2026",
    ownerId: "izzy",
    excerpt:
      "Visual principles, voice, and interface guidance for Studio North.",
    content: [
      "Studio North communicates with clarity and restraint. The interface should make the work feel calm, legible, and purposeful.",
      "Use warm neutrals, deliberate spacing, and a small set of meaningful accents. Typography should carry the hierarchy before decoration does.",
    ],
  },
  {
    id: "roadmap",
    title: "Q4 launch roadmap",
    category: "Planning",
    updated: "Oct 5, 2026",
    ownerId: "maya",
    excerpt: "Key milestones and dependencies for the onboarding launch.",
    content: [
      "The team will finalize the onboarding scope this week, review the implementation in mid-October, and prepare the stakeholder presentation for the following week.",
      "The launch checklist tracks accessibility review, release notes, and handoff responsibilities. Each owner will flag dependencies at the weekly sync.",
    ],
  },
  {
    id: "research",
    title: "Onboarding research notes",
    category: "Research",
    updated: "Oct 1, 2026",
    ownerId: "sam",
    excerpt: "Patterns from recent interviews with new workspace owners.",
    content: [
      "Participants understood the value of a shared workspace but wanted a clearer sense of what to do first.",
      "The strongest opportunities are to reduce setup choices, explain invitations in context, and give each team a useful starting point.",
    ],
  },
];
export const initialTasks: Task[] = [
  {
    id: "feedback",
    title: "Review onboarding feedback",
    due: "Oct 8, 2026",
    priority: "High",
    completed: false,
    assigneeId: "izzy",
    meetingId: "weekly",
  },
  {
    id: "presentation",
    title: "Prepare stakeholder presentation",
    due: "Oct 9, 2026",
    priority: "High",
    completed: false,
    assigneeId: "maya",
    meetingId: "launch",
  },
  {
    id: "requirements-task",
    title: "Update product requirements",
    due: "Oct 9, 2026",
    priority: "Medium",
    completed: false,
    assigneeId: "izzy",
    meetingId: "weekly",
  },
  {
    id: "mobile",
    title: "Finalize mobile navigation",
    due: "Oct 12, 2026",
    priority: "Medium",
    completed: false,
    assigneeId: "jordan",
    meetingId: "handoff",
  },
  {
    id: "checklist",
    title: "Review launch checklist",
    due: "Oct 13, 2026",
    priority: "Medium",
    completed: false,
    assigneeId: "maya",
    meetingId: "launch",
  },
  {
    id: "share",
    title: "Share meeting decisions",
    due: "Oct 6, 2026",
    priority: "Low",
    completed: true,
    assigneeId: "izzy",
    meetingId: "launch",
  },
];
export function userName(id: string) {
  return users.find((user) => user.id === id)?.name ?? "Team member";
}
