import { useEffect, useState } from "react";
import { useBoard } from "../context/BoardContext.jsx";
import { PRIORITIES } from "../utils/constants.js";

export default function TaskModal({ task, onClose }) {
  const { dispatch } = useBoard();
  const isEdit = Boolean(task.id);
  const [form, setForm] = useState({
    title: task.title ?? "",
    description: task.description ?? "",
    priority: task.priority ?? "medium",
    due: task.due ?? "",
    status: task.status ?? "todo",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError("Give the task a title.");
    dispatch(
      isEdit
        ? { type: "UPDATE", task: { ...form, title: form.title.trim(), id: task.id } }
        : { type: "ADD", task: { ...form, title: form.title.trim() } }
    );
    onClose();
  };

  return (
    <div className="overlay" onMouseDown={onClose}>
      <form className="modal" onMouseDown={(e) => e.stopPropagation()} onSubmit={submit}>
        <h2>{isEdit ? "Edit task" : "New task"}</h2>

        <label>
          Title
          <input className="input" autoFocus value={form.title} onChange={set("title")} />
        </label>
        {error && <p className="error">{error}</p>}

        <label>
          Description
          <textarea className="input" rows="3" value={form.description} onChange={set("description")} />
        </label>

        <div className="row">
          <label>
            Priority
            <select className="input" value={form.priority} onChange={set("priority")}>
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>
          <label>
            Due date
            <input className="input" type="date" value={form.due} onChange={set("due")} />
          </label>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn primary">
            {isEdit ? "Save changes" : "Add task"}
          </button>
        </div>
      </form>
    </div>
  );
}
