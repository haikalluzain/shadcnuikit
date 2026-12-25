"use client";

import * as React from "react";
import {
  Archive,
  FileSearchIcon,
  LayoutGridIcon,
  ListIcon,
  MenuIcon,
  PenLine,
  Search,
  SquarePen,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { NoteItem } from "@/data/notes";
import { cn } from "@/lib/utils";
import { AddNoteDialog, EditLabelsDialog } from "./notes-dialogs";
import { useNotesStore } from "./notes-store";

function NotesNavContent({ onNavigate }: { onNavigate?: () => void }) {
  const { notes, labels, filter, setFilter } = useNotesStore();
  const activeCount = notes.filter((n) => !n.isArchived).length;
  const archiveCount = notes.filter((n) => n.isArchived).length;

  const navClass = (active: boolean) =>
    cn(
      "w-full justify-start",
      active ? "bg-muted font-medium text-foreground" : "text-muted-foreground"
    );

  return (
    <div className="flex flex-col rounded-xl p-2 xl:border">
      <div className="space-y-0.5">
        <Button
          variant="ghost"
          className={navClass(filter.view === "notes" && filter.labelId === null)}
          onClick={() => {
            setFilter({ view: "notes", labelId: null });
            onNavigate?.();
          }}
        >
          <SquarePen />
          Notes
          <span className="text-muted-foreground ml-auto text-xs tabular-nums">
            {activeCount}
          </span>
        </Button>
        <Button
          variant="ghost"
          className={navClass(filter.view === "archive")}
          onClick={() => {
            setFilter({ view: "archive", labelId: null });
            onNavigate?.();
          }}
        >
          <Archive />
          Archive
          <span className="text-muted-foreground ml-auto text-xs tabular-nums">
            {archiveCount}
          </span>
        </Button>
        <EditLabelsDialog>
          <Button variant="ghost" className={navClass(false)}>
            <PenLine />
            Edit labels
          </Button>
        </EditLabelsDialog>
      </div>

      <div className="my-2 border-t" />

      <div className="text-muted-foreground px-2.5 py-1.5 text-xs font-medium">
        Labels
      </div>
      <nav className="space-y-0.5">
        {labels.map((label) => {
          const count = notes.filter(
            (n) => !n.isArchived && n.labels.includes(label.id)
          ).length;
          const isActive = filter.labelId === label.id;
          return (
            <Button
              key={label.id}
              variant="ghost"
              aria-pressed={isActive}
              className={cn(navClass(isActive), "font-normal", isActive && "font-medium")}
              onClick={() => {
                setFilter({
                  view: "notes",
                  labelId: isActive ? null : label.id,
                });
                onNavigate?.();
              }}
            >
              <span className={cn("size-2 rounded-full", label.color)} />
              {label.title}
              <span className="text-muted-foreground ml-auto text-xs tabular-nums">
                {count}
              </span>
            </Button>
          );
        })}
      </nav>
    </div>
  );
}

function NoteCard({ note }: { note: NoteItem }) {
  const { labels, toggleChecklistItem } = useNotesStore();

  return (
    <Card className="hover:ring-foreground/20 relative mb-4 block break-inside-avoid gap-0 overflow-hidden transition-shadow group-data-[view-mode=list]:py-0 group-data-[view-mode=masonry]:pt-0 md:group-data-[view-mode=list]:flex md:group-data-[view-mode=list]:flex-row">
      {note.type === "image" && note.image && (
        <figure className="top-0 h-full shrink-0 md:group-data-[view-mode=list]:w-62">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            width="200px"
            height="150px"
            src={note.image}
            alt={note.title}
            className="aspect-4/3 h-full w-full object-cover group-data-[view-mode=list]:md:absolute md:group-data-[view-mode=list]:w-62"
          />
        </figure>
      )}
      <CardContent className="pt-4 group-data-[view-mode=list]:pb-4">
        <div className="space-y-3">
          <h3 className="text-base font-semibold">{note.title}</h3>
          {note.type !== "text" && note.content && (
            <p className="text-muted-foreground text-sm">{note.content}</p>
          )}
          {note.type === "checklist" && note.items && (
            <ul className="space-y-2.5">
              {note.items.map((item, idx) => (
                <li key={idx} className="flex items-center space-x-2">
                  <Checkbox
                    id={`checklist_${note.id}_${idx}`}
                    checked={item.checked}
                    onCheckedChange={(checked) =>
                      toggleChecklistItem(note.id, idx, checked === true)
                    }
                  />
                  <label
                    htmlFor={`checklist_${note.id}_${idx}`}
                    className={cn(
                      "cursor-pointer text-sm leading-none",
                      item.checked && "text-muted-foreground line-through"
                    )}
                  >
                    {item.text}
                  </label>
                </li>
              ))}
            </ul>
          )}
          {note.type === "text" && note.content && (
            <p className="text-muted-foreground text-sm whitespace-pre-line">
              {note.content}
            </p>
          )}
          {note.labels.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {note.labels.map((labelId) => {
                const label = labels.find((entry) => entry.id === labelId);
                if (!label) return null;
                return (
                  <span
                    key={labelId}
                    className="inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium"
                  >
                    <span
                      className={cn("size-1.5 shrink-0 rounded-full", label.color)}
                    />
                    {label.title}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function NotesView() {
  const { notes, labels, filter, setFilter } = useNotesStore();
  const [search, setSearch] = React.useState("");
  const [viewMode, setViewMode] = React.useState<"masonry" | "list">("masonry");
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const query = search.trim().toLowerCase();
  const filteredNotes = notes.filter((note) => {
    if (filter.view === "archive" ? !note.isArchived : note.isArchived) {
      return false;
    }
    if (filter.labelId !== null && !note.labels.includes(filter.labelId)) {
      return false;
    }
    if (!query) return true;
    const haystack = [
      note.title,
      note.content ?? "",
      ...(note.items ?? []).map((i) => i.text),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });

  const activeLabel = labels.find((l) => l.id === filter.labelId);
  const hasFilters = query !== "" || filter.labelId !== null;

  return (
    <div className="flex items-start lg:space-x-4">
      <div className="sticky top-18 hidden w-64 shrink-0 space-y-3 xl:block">
        <AddNoteDialog />
        <NotesNavContent />
      </div>

      <div className="min-w-0 flex-1">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="relative flex max-w-md flex-1 gap-3 xl:gap-0">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Open notes navigation"
                    className="flex shrink-0 xl:hidden"
                  />
                }
              >
                <MenuIcon />
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-3 pt-10">
                <SheetTitle className="sr-only">Notes navigation</SheetTitle>
                <NotesNavContent onNavigate={() => setMobileMenuOpen(false)} />
              </SheetContent>
            </Sheet>
            <div className="relative flex-1">
              <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
              <Input
                className="w-full ps-8"
                placeholder="Search notes..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>

          <div className="flex">
            <ButtonGroup className="hidden xl:flex">
              <Button
                variant="outline"
                size="icon"
                aria-label="Masonry view"
                aria-pressed={viewMode === "masonry"}
                className={cn(viewMode === "masonry" && "bg-muted")}
                onClick={() => setViewMode("masonry")}
              >
                <LayoutGridIcon />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                className={cn(viewMode === "list" && "bg-muted")}
                onClick={() => setViewMode("list")}
              >
                <ListIcon />
              </Button>
            </ButtonGroup>
            <div className="block xl:hidden">
              <AddNoteDialog />
            </div>
          </div>
        </div>

        {(filter.view === "archive" || activeLabel) && (
          <div className="text-muted-foreground mb-3 flex items-center gap-2 text-sm">
            {filter.view === "archive" ? (
              "Archive"
            ) : (
              <>
                <span className={cn("size-2 rounded-full", activeLabel?.color)} />
                {activeLabel?.title}
              </>
            )}
            <span className="tabular-nums">· {filteredNotes.length}</span>
          </div>
        )}

        {filteredNotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed px-4 py-16 text-center">
            <div className="bg-muted mb-3 flex size-10 items-center justify-center rounded-full">
              <FileSearchIcon className="text-muted-foreground size-5" />
            </div>
            <h3 className="text-sm font-medium">
              {filter.view === "archive" && !hasFilters
                ? "Archive is empty"
                : "No notes found"}
            </h3>
            <p className="text-muted-foreground mt-1 max-w-sm text-sm">
              {query
                ? `No notes match "${search}".`
                : filter.view === "archive"
                  ? "Archived notes will show up here."
                  : "There are no notes with this label yet."}
            </p>
            {hasFilters && (
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSearch("");
                  setFilter({ view: filter.view, labelId: null });
                }}
              >
                Clear filters
              </Button>
            )}
          </div>
        ) : (
          <div
            data-view-mode={viewMode}
            className={cn(
              "group",
              viewMode === "masonry" &&
                "box-border columns-1 gap-4 [column-fill:_balance] group-data-[theme-content-layout=centered]/layout:columns-3 group-data-[theme-content-layout=full]/layout:columns-1 sm:group-data-[theme-content-layout=full]:columns-2 md:group-data-[theme-content-layout=full]/layout:columns-3 lg:columns-2 xl:group-data-[theme-content-layout=full]/layout:columns-4"
            )}
          >
            {filteredNotes.map((note) => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
