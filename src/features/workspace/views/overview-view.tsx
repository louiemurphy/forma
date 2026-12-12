import { ArrowRight, CalendarDays, FileText } from "lucide-react";
import { documents, meetings, users, workspace } from "../data/mock-data";
import type { Task } from "../types";
import { TaskRow } from "../components/task-row";

type Props = {
  tasks: Task[];
  onToggle: (id: string) => void;
  onMeeting: (id: string) => void;
  onDocument: (id: string) => void;
  onTasks: () => void;
};
export function OverviewView({
  tasks,
  onToggle,
  onMeeting,
  onDocument,
  onTasks,
}: Props) {
  const currentUser = users.find((user) => user.id === workspace.userId)!;
  const open = tasks.filter((task) => !task.completed);
  return (
    <div className="workspace-view">
      <div className="view-heading">
        <div>
          <p className="workspace-kicker">Wednesday, October 7</p>
          <h2>Good morning, {currentUser.name}.</h2>
          <p>Here&apos;s what needs your attention today.</p>
        </div>
        <span className="today-label">Your workspace</span>
      </div>
      <div className="briefing">
        <div className="briefing-mark" aria-hidden="true" />
        <div>
          <span className="workspace-kicker">
            Workspace briefing <span>· Sample</span>
          </span>
          <p>
            The onboarding flow is moving forward. Review the feedback and
            update the requirements before the Q4 stakeholder review.
          </p>
        </div>
      </div>
      <div className="overview-grid">
        <section className="workspace-group">
          <div className="group-heading">
            <div>
              <h3>Upcoming tasks</h3>
              <p>{open.length} open across your workspace</p>
            </div>
            <button type="button" className="text-action" onClick={onTasks}>
              View all <ArrowRight size={14} strokeWidth={1.7} />
            </button>
          </div>
          <div>
            {open.slice(0, 3).map((task) => (
              <TaskRow key={task.id} task={task} onToggle={onToggle} compact />
            ))}
            {open.length === 0 && (
              <p className="empty-message">All tasks are complete.</p>
            )}
          </div>
        </section>
        <div className="overview-side">
          <section className="workspace-group">
            <div className="group-heading">
              <div>
                <h3>Recent meetings</h3>
                <p>Pick up where you left off</p>
              </div>
            </div>
            {meetings.slice(0, 2).map((meeting) => (
              <button
                className="item-row"
                type="button"
                key={meeting.id}
                onClick={() => onMeeting(meeting.id)}
              >
                <span className="item-icon item-icon-meeting">
                  <CalendarDays
                    size={16}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </span>
                <span className="item-text">
                  <strong>{meeting.title}</strong>
                  <small>
                    {meeting.date} · {meeting.duration}
                  </small>
                </span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.7}
                  className="row-arrow"
                  aria-hidden="true"
                />
              </button>
            ))}
          </section>
          <section className="workspace-group">
            <div className="group-heading">
              <div>
                <h3>Recently updated</h3>
                <p>Documents from your team</p>
              </div>
            </div>
            {documents.slice(0, 2).map((doc) => (
              <button
                className="item-row"
                type="button"
                key={doc.id}
                onClick={() => onDocument(doc.id)}
              >
                <span className="item-icon item-icon-document">
                  <FileText size={16} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="item-text">
                  <strong>{doc.title}</strong>
                  <small>
                    {doc.category} · {doc.updated}
                  </small>
                </span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.7}
                  className="row-arrow"
                  aria-hidden="true"
                />
              </button>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
