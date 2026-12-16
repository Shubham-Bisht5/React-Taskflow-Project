export default function Stats({ tasks }) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === "done").length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <section className="stats" aria-label="Progress">
      <p>
        <strong>{done}</strong> of <strong>{total}</strong> tasks done
      </p>
      <div className="bar" role="progressbar" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100">
        <div className="bar-fill" style={{ width: `${percent}%` }} />
      </div>
      <span className="percent">{percent}%</span>
    </section>
  );
}
