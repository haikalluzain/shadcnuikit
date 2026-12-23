"use client";

import * as React from "react";
import { format } from "date-fns";
import { Clock, PlusCircle, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  HOSPITAL_ANCHOR_DATE,
  INITIAL_HOSPITAL_NOTES,
  type HospitalNoteItem,
} from "@/data/hospital";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

export function HospitalNotesCard() {
  const [notes, setNotes] = React.useState<HospitalNoteItem[]>(
    INITIAL_HOSPITAL_NOTES
  );
  const [draft, setDraft] = React.useState("");

  const addNote = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      {
        id: Date.now(),
        date: HOSPITAL_ANCHOR_DATE,
        text: trimmed,
      },
      ...prev,
    ]);
    setDraft("");
    toast.success("Note added.");
  };

  const removeNote = (id: number) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
    toast.success("Note removed.");
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Notes</CardTitle>
        <CardDescription>{notes.length} notes for the team</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="divide-y">
          {notes.map((note) => (
            <div
              key={note.id}
              className="group flex h-11 items-center justify-between gap-3 text-sm"
            >
              <span className="truncate group-hover:underline">
                {note.text}
              </span>
              <div className="flex items-center gap-3">
                <span className="text-muted-foreground flex shrink-0 items-center gap-1.5 text-xs tabular-nums lg:group-hover:hidden">
                  <Clock className="size-3" /> {format(note.date, "MMM d")}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-xs"
                  aria-label={`Delete note ${note.text}`}
                  className="lg:hidden group-hover:inline-flex"
                  onClick={() => removeNote(note.id)}
                >
                  <Trash2 />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <InputGroup className="mt-auto">
          <InputGroupInput
            placeholder="Add a new note"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addNote();
              }
            }}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton variant="secondary" onClick={addNote}>
              <PlusCircle />
              Add
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </CardContent>
    </Card>
  );
}
