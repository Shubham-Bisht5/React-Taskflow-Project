import { useBoard } from "../context/BoardContext.jsx";
import { COLUMNS } from "../utils/constants.js";

function formatDue(due) {
  if (!due) return null;
  const d = new Date(due + "T00:00:00");
  const overdue = d < new Date(new Date().toDateString());
  return { label: d.toLocaleDateString(undefined, { day: "numeric", month: "short" }), overdue };
}

export default function TaskCard({ task, onEdit }) {
  const { dispatch } = useBoard();
  const index = COLUMNS.findIndex((c) => c.id === task.status);
  const due = formatDue(task.due);

  const move = (step) => dispatch({ type: "MOVE", id: task.id, status: COLUMNS[index + step].id });

  return (
    <article
      className={`card p-${task.priority}`}
      draggable
      onDragStart={(e) => e.dataTransfer.setData("text/plain", task.id)}
    >
      <div className="card-top">
        <h3>{task.title}</h3>
        <span className={`tag ${task.priority}`}>{task.priority}</span>
      </div>

      {task.description && <p className="desc">{task.description}</p>}
      {due && <p className={`due ${due.overdue && task.status !== "done" ? "overdue" : ""}`}>Due {due.label}</p>}

      <div className="card-actions">
        <div>
          <button className="icon-btn" disabled={index === 0} onClick={() => move(-1)} aria-label="Move left">
            ←
          </button>
          <button
            className="icon-btn"
            disabled={index === COLUMNS.length - 1}
            onClick={() => move(1)}
            aria-label="Move right"
          >
            →
          </button>
        </div>
        <div>
          <button className="link-btn" onClick={onEdit}>
            Edit
          </button>
          <button className="link-btn danger" onClick={() => dispatch({ type: "DELETE", id: task.id })}>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
