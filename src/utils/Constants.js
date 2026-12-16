export const COLUMNS = [
  { id: "todo", title: "To do" },
  { id: "doing", title: "In progress" },
  { id: "done", title: "Done" },
];

export const PRIORITIES = ["low", "medium", "high"];

export const SEED_TASKS = [
  { id: "t1", title: "Design the landing page", description: "Wireframe, then build in React.", priority: "high", due: "", status: "todo" },
  { id: "t2", title: "Connect the contact form to an API", description: "POST to /api/contact and show errors.", priority: "medium", due: "", status: "doing" },
  { id: "t3", title: "Set up Git repository", description: "", priority: "low", due: "", status: "done" },
];

export const uid = () => Math.random().toString(36).slice(2, 10);
