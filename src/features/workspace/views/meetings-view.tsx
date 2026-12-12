import { ArrowLeft, CalendarDays, Clock, Users } from "lucide-react";
import { meetings, userName } from "../data/mock-data";
import type { Task } from "../types";
import { TaskRow } from "../components/task-row";

type Props = {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  tasks: Task[];
  onToggle: (id: string) => void;
};
export function MeetingsView({ selectedId, onSelect, tasks, onToggle }: Props) {
  const meeting = meetings.find((item) => item.id === selectedId);
  if (meeting) {
    const related = tasks.filter((task) => task.meetingId === meeting.id);
    return (
      <div className="workspace-view detail-view">
        <button
          type="button"
          className="back-button"
          onClick={() => onSelect(null)}
        >
          <ArrowLeft size={15} /> All meetings
        </button>
        <p className="workspace-kicker">Meeting notes · Sample</p>
        <h2>{meeting.title}</h2>
        <div className="detail-meta">
          <span>
            <CalendarDays size={15} /> {meeting.date} · {meeting.time}
          </span>
          <span>
            <Clock size={15} /> {meeting.duration}
          </span>
          <span>
            <Users size={15} />{" "}
            {meeting.participantIds.map(userName).join(", ")}
          </span>
        </div>
        <section className="detail-section">
          <h3>Summary</h3>
          <p>{meeting.summary.text}</p>
          <p className="sample-note">
            Sample summary, written for this demonstration.
          </p>
        </section>
        <section className="detail-section">
          <h3>Key decisions</h3>
          <ul>
            {meeting.decisions.map((decision) => (
              <li key={decision.id}>{decision.text}</li>
            ))}
          </ul>
        </section>
        <section className="detail-section">
          <h3>Action items</h3>
          {related.map((task) => (
            <TaskRow key={task.id} task={task} onToggle={onToggle} />
          ))}
          {related.length === 0 && <p>No action items for this meeting.</p>}
        </section>
      </div>
    );
  }
  return (
    <div className="workspace-view">
      <div className="view-heading">
        <div>
          <p className="workspace-kicker">Team conversations</p>
          <h2>Meetings</h2>
          <p>Notes and decisions from recent conversations.</p>
        </div>
        <span className="today-label">{meetings.length} meetings</span>
      </div>
      <div className="list-heading meetings-list-heading">
        <span>Meeting</span>
        <span>When</span>
      </div>
      {meetings.map((item) => (
        <button
          type="button"
          key={item.id}
          className="meeting-list-row"
          onClick={() => onSelect(item.id)}
        >
          <span>
            <strong>{item.title}</strong>
            <small>{item.summary.text}</small>
            <small>{item.participantIds.map(userName).join(", ")}</small>
          </span>
          <span className="meeting-date">
            {item.date}
            <small>
              {item.time} · {item.duration}
            </small>
          </span>
        </button>
      ))}
    </div>
  );
}
