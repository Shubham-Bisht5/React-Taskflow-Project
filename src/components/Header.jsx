export default function Header({ query, onQuery, priority, onPriority, theme, onToggleTheme, onNew }) {
  return (
    <header className="header">
      <h1 className="brand">TaskFlow</h1>

      <div className="tools">
        <input
          type="search"
          className="input"
          placeholder="Search tasks"
          aria-label="Search tasks"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
        />
        <select
          className="input"
          aria-label="Filter by priority"
          value={priority}
          onChange={(e) => onPriority(e.target.value)}
        >
          <option value="all">All priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button className="btn ghost" onClick={onToggleTheme} aria-label="Toggle dark mode">
          {theme === "light" ? "Dark" : "Light"}
        </button>
        <button className="btn primary" onClick={onNew}>
          New task
        </button>
      </div>
    </header>
  );
}
