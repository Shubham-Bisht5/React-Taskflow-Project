import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { SEED_TASKS, uid } from "../utils/constants.js";

const BoardContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, { ...action.task, id: uid() }];
    case "UPDATE":
      return state.map((t) => (t.id === action.task.id ? { ...t, ...action.task } : t));
    case "DELETE":
      return state.filter((t) => t.id !== action.id);
    case "MOVE":
      return state.map((t) => (t.id === action.id ? { ...t, status: action.status } : t));
    case "RESET":
      return SEED_TASKS;
    default:
      return state;
  }
}

function init() {
  try {
    const saved = localStorage.getItem("taskflow:tasks");
    return saved ? JSON.parse(saved) : SEED_TASKS;
  } catch {
    return SEED_TASKS;
  }
}

export function BoardProvider({ children }) {
  const [tasks, dispatch] = useReducer(reducer, undefined, init);

  useEffect(() => {
    localStorage.setItem("taskflow:tasks", JSON.stringify(tasks));
  }, [tasks]);

  const value = useMemo(() => ({ tasks, dispatch }), [tasks]);
  return <BoardContext.Provider value={value}>{children}</BoardContext.Provider>;
}

export function useBoard() {
  const ctx = useContext(BoardContext);
  if (!ctx) throw new Error("useBoard must be used inside <BoardProvider>");
  return ctx;
}
