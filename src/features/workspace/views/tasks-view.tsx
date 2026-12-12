import type { Task } from "../types";
import { TaskRow } from "../components/task-row";
export type TaskFilter = "All" | "Open" | "Completed";
export function TasksView({
  tasks,
  onToggle,
  filter,
  onFilter,
  selectedId,
}: {
  tasks: Task[];
  onToggle: (id: string) => void;
  filter: TaskFilter;
  onFilter: (filter: TaskFilter) => void;
  selectedId: string | null;
}) {
  const completed = tasks.filter((task) => task.completed).length;
  const visible = tasks.filter(
    (task) =>
      filter === "All" ||
      (filter === "Completed" ? task.completed : !task.completed),
  );
  return (
    <div className="workspace-view">
      <div className="view-heading">
        <div>
          <p className="workspace-kicker">Your work</p>
          <h2>Tasks</h2>
          <p>
            {completed} of {tasks.length} completed
          </p>
        </div>
      </div>
      <div className="task-filters" aria-label="Filter tasks">
        {(["All", "Open", "Completed"] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => onFilter(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="task-list">
        {visible.map((task) => (
          <div
            key={task.id}
            className={selectedId === task.id ? "task-selected" : ""}
          >
            <TaskRow task={task} onToggle={onToggle} />
          </div>
        ))}
        {visible.length === 0 && (
          <p className="empty-message">
            No {filter.toLowerCase()} tasks to show.
          </p>
        )}
      </div>
    </div>
  );
}
