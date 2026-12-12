import {
  meetings,
  initialTasks,
  userName,
} from "@/features/workspace/data/mock-data";

export function MeetingSummary() {
  const meeting = meetings.find((item) => item.id === "weekly")!;
  const tasks = initialTasks.filter((task) => task.meetingId === meeting.id);
  return (
    <figure
      className="feature-visual meeting-visual"
      aria-label="Sample meeting summary with decisions and related tasks"
    >
      <div className="visual-chrome">
        <span>Studio North / Meetings</span>
        <span>Example</span>
      </div>
      <div className="meeting-sheet">
        <p className="visual-label">
          Meeting notes <span>· {meeting.date}</span>
        </p>
        <h4>{meeting.title}</h4>
        <p className="visual-meta">
          {meeting.duration} ·{" "}
          {meeting.participantIds
            .map((id) => userName(id).split(" ")[0])
            .join(", ")}
        </p>
        <div className="meeting-summary-block">
          <span className="visual-label">Meeting summary</span>
          <p>{meeting.summary.text}</p>
        </div>
        <div className="meeting-detail">
          <p className="visual-label">Key decisions</p>
          <ul>
            {meeting.decisions.map((decision) => (
              <li key={decision.id}>{decision.text}</li>
            ))}
          </ul>
        </div>
        <div className="meeting-detail">
          <p className="visual-label">Action items</p>
          {tasks.map((task) => (
            <div className="visual-task" key={task.id}>
              <span className="visual-check" aria-hidden="true" />
              <span>{task.title}</span>
              <small>Open</small>
            </div>
          ))}
        </div>
      </div>
      <figcaption>Sample meeting content · Studio North</figcaption>
    </figure>
  );
}
