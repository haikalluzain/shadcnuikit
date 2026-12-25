import type { Metadata } from "next";

import { NotesView } from "@/components/apps/notes/notes-view";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Organize ideas, checklists, and images with labels, archive filtering, masonry/list views, and a rich-text editor.",
};

export default function NotesPage() {
  return <NotesView />;
}
