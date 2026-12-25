import { create } from "zustand";
import {
  initialNoteLabels,
  initialNotes,
  type NoteItem,
  type NoteLabel,
} from "@/data/notes";

export interface NotesFilter {
  view: "notes" | "archive";
  labelId: number | null;
}

interface NotesState {
  notes: NoteItem[];
  labels: NoteLabel[];
  filter: NotesFilter;
  setFilter: (filter: NotesFilter) => void;
  addNote: (note: Omit<NoteItem, "id">) => void;
  toggleChecklistItem: (noteId: number, index: number, checked: boolean) => void;
  addLabel: (title: string, color: string) => void;
  updateLabel: (id: number, title: string) => void;
  deleteLabel: (id: number) => void;
}

export const useNotesStore = create<NotesState>((set) => ({
  notes: initialNotes,
  labels: initialNoteLabels,
  filter: { view: "notes", labelId: null },
  setFilter: (filter) => set({ filter }),
  addNote: (note) =>
    set((state) => ({
      notes: [
        { ...note, id: Date.now() },
        ...state.notes,
      ],
    })),
  toggleChecklistItem: (noteId, index, checked) =>
    set((state) => ({
      notes: state.notes.map((note) =>
        note.id === noteId && note.items
          ? {
              ...note,
              items: note.items.map((item, i) =>
                i === index ? { ...item, checked } : item
              ),
            }
          : note
      ),
    })),
  addLabel: (title, color) =>
    set((state) => ({
      labels: [
        ...state.labels,
        {
          id: Math.max(0, ...state.labels.map((l) => l.id)) + 1,
          title: title.trim(),
          color,
        },
      ],
    })),
  updateLabel: (id, title) =>
    set((state) => ({
      labels: state.labels.map((label) =>
        label.id === id ? { ...label, title: title.trim() || label.title } : label
      ),
    })),
  deleteLabel: (id) =>
    set((state) => ({
      labels: state.labels.filter((label) => label.id !== id),
      notes: state.notes.map((note) => ({
        ...note,
        labels: note.labels.filter((labelId) => labelId !== id),
      })),
      filter:
        state.filter.labelId === id
          ? { ...state.filter, labelId: null }
          : state.filter,
    })),
}));
