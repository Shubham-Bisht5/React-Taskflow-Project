import { useMemo, useState, useEffect } from "react";
import { useBoard } from "./context/BoardContext.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";
import { COLUMNS } from "./utils/constants.js";
import Header from "./components/Header.jsx";
import Stats from "./components/Stats.jsx";
import Column from "./components/Column.jsx";
import TaskModal from "./components/TaskModal.jsx";

export default function App() {
  const { tasks } = useBoard();
  const [theme, setTheme] = useLocalStorage("taskflow:theme", "light");
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState("all");
  const [editing, setEditing] = useState(null); // null = closed, {} = new, task = edit

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tasks.filter((t) => {
      const matchesText = !q || t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q);
      const matchesPriority = priority === "all" || t.priority === priority;
      return matchesText && matchesPriority;
    });
  }, [tasks, query, priority]);

  return (
    <div className="app">
      <Header
        query={query}
        onQuery={setQuery}
        priority={priority}
        onPriority={setPriority}
        theme={theme}
        onToggleTheme={() => setTheme(theme === "light" ? "dark" : "light")}
        onNew={() => setEditing({})}
      />
      <Stats tasks={tasks} />
      <main className="board">
        {COLUMNS.map((col) => (
          <Column
            key={col.id}
            column={col}
            tasks={visible.filter((t) => t.status === col.id)}
            onEdit={setEditing}
          />
        ))}
      </main>
      {editing && <TaskModal task={editing} onClose={() => setEditing(null)} />}
    </div>
  );
}
