import { KanbanBoardView } from "@/components/apps/kanban/kanban-board-view";

export const metadata = {
  title: "Kanban Board | Shadcn UI Kit",
  description: "Drag-and-drop task board with board, list, and table views.",
};

export default function KanbanPage() {
  return <KanbanBoardView />;
}
