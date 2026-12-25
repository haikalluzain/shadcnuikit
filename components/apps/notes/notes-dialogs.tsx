"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Archive,
  Check,
  ImageIcon,
  Pen,
  PlusIcon,
  SquarePen,
  Tag,
  Trash2,
  Trash2Icon,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { LABEL_COLOR_SWATCHES } from "@/data/notes";
import { cn } from "@/lib/utils";
import { NotesEditor } from "./notes-editor";
import { useNotesStore } from "./notes-store";

export function AddNoteDialog() {
  const { labels, addNote } = useNotesStore();
  const [open, setOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [html, setHtml] = React.useState("");
  const [plainText, setPlainText] = React.useState("");
  const [imagePreview, setImagePreview] = React.useState<string | null>(null);
  const [selectedLabelIds, setSelectedLabelIds] = React.useState<number[]>([]);
  const [isArchived, setIsArchived] = React.useState(false);
  const [editorKey, setEditorKey] = React.useState(0);

  const resetForm = () => {
    setTitle("");
    setHtml("");
    setPlainText("");
    setImagePreview(null);
    setSelectedLabelIds([]);
    setIsArchived(false);
    setEditorKey((k) => k + 1);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedText = plainText.trim();
    if (!trimmedTitle && !trimmedText && !imagePreview) {
      toast.error("Add a title or content before saving");
      return;
    }
    addNote({
      title: trimmedTitle || "Untitled note",
      type: imagePreview ? "image" : "text",
      image: imagePreview ?? undefined,
      content: trimmedText || undefined,
      labels: selectedLabelIds,
      isArchived,
    });
    toast.success(isArchived ? "Note saved to Archive" : "Note added");
    resetForm();
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) resetForm();
        setOpen(nextOpen);
      }}
    >
      <DialogTrigger render={<Button className="w-full" />}>
        <SquarePen />
        <span className="hidden md:block">Add note</span>
      </DialogTrigger>
      <DialogContent className="max-h-screen overflow-y-auto p-0 sm:max-w-2xl">
        {imagePreview && (
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imagePreview}
              alt="Note cover preview"
              className="aspect-video w-full rounded-t-xl object-cover"
            />
          </figure>
        )}
        <DialogTitle className="sr-only">Add note</DialogTitle>
        <form
          onSubmit={handleSubmit}
          className={cn("min-w-0", imagePreview ? "p-6 pt-0" : "p-6")}
        >
          <div className="space-y-4">
            <Input
              placeholder="Title"
              name="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="mb-2 rounded-none border-0 bg-transparent! px-0 text-2xl! shadow-none focus-visible:ring-0"
            />
            <NotesEditor
              key={editorKey}
              value={html}
              onChange={setHtml}
              onTextChange={setPlainText}
              className="w-full"
              editorContentClassName="p-4"
              placeholder="Enter note description..."
              autofocus
            />
          </div>

          <div className="mt-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <div>
                        <Input
                          id="note-picture-upload"
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={(event) => {
                            const file = event.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                setImagePreview(reader.result as string);
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                        <Button type="button" variant="ghost" size="icon">
                          <label
                            htmlFor="note-picture-upload"
                            className="flex cursor-pointer items-center justify-center"
                          >
                            <ImageIcon className="size-4" />
                            <span className="sr-only">Add image</span>
                          </label>
                        </Button>
                      </div>
                    }
                  />
                  <TooltipContent>Add image</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <Popover>
                    <TooltipTrigger
                      render={
                        <PopoverTrigger
                          render={
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label="Add tag"
                            />
                          }
                        />
                      }
                    >
                      <Tag className="size-4" />
                    </TooltipTrigger>
                    <PopoverContent className="w-[200px] p-0" align="start">
                      <Command>
                        <CommandInput placeholder="Search tags..." className="h-9" />
                        <CommandList>
                          <CommandEmpty>No labels found.</CommandEmpty>
                          <CommandGroup className="p-2">
                            {labels.map((label) => {
                              const selected = selectedLabelIds.includes(label.id);
                              return (
                                <CommandItem
                                  key={label.id}
                                  value={label.title}
                                  className="flex items-center py-2"
                                  onSelect={() => {
                                    setSelectedLabelIds((prev) =>
                                      selected
                                        ? prev.filter((id) => id !== label.id)
                                        : [...prev, label.id]
                                    );
                                  }}
                                >
                                  <div className="flex grow items-center gap-2">
                                    <span
                                      className={cn(
                                        "block size-3 rounded-full",
                                        label.color
                                      )}
                                    />
                                    <span className="text-sm leading-none">
                                      {label.title}
                                    </span>
                                    {selected && (
                                      <Check className="text-primary ms-auto size-3" />
                                    )}
                                  </div>
                                </CommandItem>
                              );
                            })}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                  <TooltipContent>Add tag</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        type="button"
                        variant={isArchived ? "secondary" : "ghost"}
                        size="icon"
                        aria-label="Archive"
                        aria-pressed={isArchived}
                        onClick={() => setIsArchived((prev) => !prev)}
                      />
                    }
                  >
                    <Archive className="size-4" />
                  </TooltipTrigger>
                  <TooltipContent>
                    {isArchived ? "Unarchive" : "Archive"}
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Discard"
                        onClick={() => {
                          resetForm();
                          setOpen(false);
                        }}
                      />
                    }
                  >
                    <Trash2Icon className="size-4" />
                  </TooltipTrigger>
                  <TooltipContent>Delete</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <Button type="submit">Add note</Button>
          </div>

          {selectedLabelIds.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {selectedLabelIds.map((id) => {
                const label = labels.find((entry) => entry.id === id);
                if (!label) return null;
                return (
                  <Badge key={id} variant="outline">
                    <span
                      className={cn("mr-1 size-2 rounded-full", label.color)}
                    />
                    {label.title}
                  </Badge>
                );
              })}
            </div>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function EditLabelsDialog({
  children,
}: {
  children: React.ReactElement;
}) {
  const { labels, notes, addLabel, updateLabel, deleteLabel } = useNotesStore();
  const [editingId, setEditingId] = React.useState<number | null>(null);
  const [editValue, setEditValue] = React.useState("");
  const [newLabelName, setNewLabelName] = React.useState("");
  const [selectedColor, setSelectedColor] = React.useState<string>(
    LABEL_COLOR_SWATCHES[0]
  );

  return (
    <Dialog>
      <DialogTrigger render={children} />
      <DialogContent className="max-h-screen overflow-y-auto sm:max-w-96">
        <DialogHeader>
          <DialogTitle>Edit labels</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-1">
            {labels.map((label) => {
              const count = notes.filter((n) => n.labels.includes(label.id)).length;
              const isEditing = editingId === label.id;
              return (
                <div
                  key={label.id}
                  className="flex items-center justify-between rounded-md py-1"
                >
                  {isEditing ? (
                    <div className="flex flex-1 items-center gap-1">
                      <Input
                        value={editValue}
                        onChange={(event) => setEditValue(event.target.value)}
                        className="me-1 h-8"
                        autoFocus
                        onKeyDown={(event) => {
                          if (event.key === "Enter") {
                            updateLabel(label.id, editValue);
                            setEditingId(null);
                          } else if (event.key === "Escape") {
                            setEditingId(null);
                          }
                        }}
                      />
                      <Button
                        size="icon-sm"
                        variant="ghost"
                        aria-label="Save label"
                        onClick={() => {
                          updateLabel(label.id, editValue);
                          setEditingId(null);
                        }}
                      >
                        <Check />
                      </Button>
                      <Button
                        size="icon-sm"
                        variant="ghost"
                        aria-label="Cancel edit"
                        onClick={() => setEditingId(null)}
                      >
                        <X />
                      </Button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "size-3 shrink-0 rounded-full",
                            label.color
                          )}
                        />
                        <span className="text-sm">{label.title}</span>
                        <span className="text-muted-foreground text-xs tabular-nums">
                          {count}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Button
                          size="icon-sm"
                          variant="ghost"
                          aria-label={`Edit ${label.title}`}
                          onClick={() => {
                            setEditingId(label.id);
                            setEditValue(label.title);
                          }}
                        >
                          <Pen className="size-3.5" />
                        </Button>
                        <Button
                          size="icon-sm"
                          variant="ghost"
                          aria-label={`Delete ${label.title}`}
                          onClick={() => {
                            deleteLabel(label.id);
                            toast.success(`Label "${label.title}" deleted`);
                          }}
                        >
                          <Trash2 className="size-3.5 text-red-500" />
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div className="border-t pt-5">
            <h4 className="mb-2 text-sm font-medium">Add New Label</h4>
            <div className="relative flex items-center gap-2">
              <span
                className={cn(
                  "absolute start-3 size-3 shrink-0 rounded-full",
                  selectedColor
                )}
              />
              <Input
                placeholder="New label name"
                value={newLabelName}
                onChange={(event) => setNewLabelName(event.target.value)}
                className="flex-1 ps-9"
                onKeyDown={(event) => {
                  if (event.key === "Enter" && newLabelName.trim()) {
                    addLabel(newLabelName, selectedColor);
                    setNewLabelName("");
                  }
                }}
              />
              <Button
                size="icon"
                aria-label="Create label"
                disabled={!newLabelName.trim()}
                onClick={() => {
                  addLabel(newLabelName, selectedColor);
                  setNewLabelName("");
                  toast.success("Label added");
                }}
              >
                <PlusIcon />
              </Button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Label className="text-muted-foreground block text-xs">
                Select color
              </Label>
              <div className="flex flex-wrap gap-2">
                {LABEL_COLOR_SWATCHES.map((swatch) => (
                  <button
                    key={swatch}
                    type="button"
                    aria-label={`Color ${swatch.replace("bg-", "")}`}
                    onClick={() => setSelectedColor(swatch)}
                    className={cn(
                      "size-5 rounded-full transition-shadow",
                      swatch,
                      selectedColor === swatch &&
                        "ring-primary ring-2 ring-offset-2"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
