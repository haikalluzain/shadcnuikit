import { create } from "zustand";
import {
  initialColumnTitles,
  initialColumns,
  type KanbanTask,
} from "@/data/kanban";

interface DetailRef {
  columnId: string;
  taskId: string;
}

interface KanbanState {
  columns: Record<string, KanbanTask[]>;
  columnTitles: Record<string, string>;
  addTaskOpen: boolean;
  addTaskColumn: string | null;
  detailTask: DetailRef | null;
  setColumns: (columns: Record<string, KanbanTask[]>) => void;
  addColumn: (title: string) => void;
  addTask: (columnId: string, task: KanbanTask) => void;
  openAddTask: (columnId?: string) => void;
  closeAddTask: () => void;
  openTaskDetail: (columnId: string, taskId: string) => void;
  closeTaskDetail: () => void;
  moveTask: (taskId: string, fromCol: string, toCol: string) => void;
  updateTask: (
    columnId: string,
    taskId: string,
    updater: (task: KanbanTask) => KanbanTask
  ) => void;
  addSubtask: (columnId: string, taskId: string, title: string) => void;
  toggleSubtask: (columnId: string, taskId: string, subtaskId: string) => void;
  addComment: (columnId: string, taskId: string, text: string) => void;
  addFile: (
    columnId: string,
    taskId: string,
    file: { name: string; size: string }
  ) => void;
}

function formatNow(): string {
  const now = new Date();
  const datePart = now.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const timePart = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  return `${datePart} at ${timePart}`;
}

export const useKanbanStore = create<KanbanState>((set, get) => ({
  columns: initialColumns,
  columnTitles: initialColumnTitles,
  addTaskOpen: false,
  addTaskColumn: null,
  detailTask: null,

  setColumns: (columns) => set({ columns }),

  addColumn: (title) =>
    set((state) => {
      const id = `col-${Date.now()}`;
      return {
        columns: { ...state.columns, [id]: [] },
        columnTitles: { ...state.columnTitles, [id]: title },
      };
    }),

  addTask: (columnId, task) =>
    set((state) => ({
      columns: {
        ...state.columns,
        [columnId]: [...(state.columns[columnId] ?? []), task],
      },
    })),

  openAddTask: (columnId) =>
    set({ addTaskOpen: true, addTaskColumn: columnId ?? null }),

  closeAddTask: () => set({ addTaskOpen: false, addTaskColumn: null }),

  openTaskDetail: (columnId, taskId) =>
    set({ detailTask: { columnId, taskId } }),

  closeTaskDetail: () => set({ detailTask: null }),

  moveTask: (taskId, fromCol, toCol) =>
    set((state) => {
      if (fromCol === toCol) return state;
      const task = state.columns[fromCol]?.find((item) => item.id === taskId);
      if (!task) return state;
      return {
        columns: {
          ...state.columns,
          [fromCol]: state.columns[fromCol].filter(
            (item) => item.id !== taskId
          ),
          [toCol]: [...(state.columns[toCol] ?? []), task],
        },
        detailTask:
          state.detailTask?.taskId === taskId
            ? { columnId: toCol, taskId }
            : state.detailTask,
      };
    }),

  updateTask: (columnId, taskId, updater) =>
    set((state) => ({
      columns: {
        ...state.columns,
        [columnId]: (state.columns[columnId] ?? []).map((item) =>
          item.id === taskId ? updater(item) : item
        ),
      },
    })),

  addSubtask: (columnId, taskId, title) =>
    get().updateTask(columnId, taskId, (task) => ({
      ...task,
      subtasks: [
        ...(task.subtasks ?? []),
        { id: `st-${Date.now()}`, title, done: false },
      ],
    })),

  toggleSubtask: (columnId, taskId, subtaskId) =>
    get().updateTask(columnId, taskId, (task) => ({
      ...task,
      subtasks: (task.subtasks ?? []).map((st) =>
        st.id === subtaskId ? { ...st, done: !st.done } : st
      ),
    })),

  addComment: (columnId, taskId, text) =>
    get().updateTask(columnId, taskId, (task) => ({
      ...task,
      commentsList: [
        ...(task.commentsList ?? []),
        {
          id: `c-${Date.now()}`,
          author: "You",
          date: formatNow(),
          text,
        },
      ],
    })),

  addFile: (columnId, taskId, file) =>
    get().updateTask(columnId, taskId, (task) => ({
      ...task,
      files: [...(task.files ?? []), { id: `f-${Date.now()}`, ...file }],
    })),
}));
