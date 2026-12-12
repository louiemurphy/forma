import type { Task } from "../types";
export function TaskRow({
  task,
  onToggle,
  compact = false,
}: {
  task: Task;
  onToggle: (id: string) => void;
  compact?: boolean;
}) {
  return (
    <div className={`task-item ${task.completed ? "is-done" : ""}`}>
      <label className="task-check-control">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`${task.completed ? "Reopen" : "Complete"} ${task.title}`}
        />
      </label>
      <div className="task-text">
        <span>{task.title}</span>
        <small>Due {task.due}</small>
      </div>
      {!compact && (
        <span className={`priority priority-${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      )}
    </div>
  );
}
