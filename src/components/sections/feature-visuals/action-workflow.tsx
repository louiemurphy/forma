import { meetings, initialTasks } from "@/features/workspace/data/mock-data";

export function ActionWorkflow() {
  const meeting = meetings.find((item) => item.id === "handoff")!;
  const task = initialTasks.find((item) => item.id === "mobile")!;
  return (
    <figure
      className="feature-visual workflow-visual"
      aria-label="Illustrative sequence from an engineering handoff decision through a related task to eventual completion"
    >
      <div className="workflow-panel">
        <div className="workflow-header">
          <div>
            <p className="visual-label">Studio North / Workflow</p>
            <h4>A decision, carried forward.</h4>
          </div>
          <span className="workflow-sample">Illustrative</span>
        </div>
        <ol className="workflow-sequence">
          <li>
            <span className="workflow-index">1</span>
            <div>
              <p className="visual-label">Meeting decision</p>
              <strong>{meeting.decisions[0].text}</strong>
              <small>
                {meeting.title} · {meeting.date}
              </small>
            </div>
          </li>
          <li>
            <span className="workflow-index">2</span>
            <div>
              <p className="visual-label">Action item</p>
              <strong>{task.title}</strong>
              <small>Follow-up from the handoff</small>
            </div>
          </li>
          <li>
            <span className="workflow-index">3</span>
            <div>
              <p className="visual-label">Workspace task</p>
              <strong>{task.title}</strong>
              <small>Jordan Lee · Due {task.due} · Open</small>
            </div>
          </li>
          <li>
            <span className="workflow-index">4</span>
            <div>
              <p className="visual-label">Completion</p>
              <strong>Mark complete when finished</strong>
              <small>Example next step · not yet completed</small>
            </div>
          </li>
        </ol>
      </div>
      <figcaption>
        Illustrative sequence · Status shown is sample data
      </figcaption>
    </figure>
  );
}
