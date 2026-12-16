import { useState } from "react";
import { useBoard } from "../context/BoardContext.jsx";
import TaskCard from "./TaskCard.jsx";

export default function Column({ column, tasks, onEdit }) {
  const { dispatch } = useBoard();
  const [over, setOver] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    if (id) dispatch({ type: "MOVE", id, status: column.id });
    setOver(false);
  };

  return (
    <section
      className={`column ${over ? "over" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={handleDrop}
      aria-label={column.title}
    >
      <h2 className="column-title">
        {column.title} <span className="count">{tasks.length}</span>
      </h2>

      <div className="cards">
        {tasks.length === 0 && <p className="empty">Nothing here. Drag a task in or add a new one.</p>}
        {tasks.map((t) => (
          <TaskCard key={t.id} task={t} onEdit={() => onEdit(t)} />
        ))}
      </div>
    </section>
  );
}
