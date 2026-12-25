"use client";

import * as React from "react";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Image from "@tiptap/extension-image";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Strikethrough,
  Trash2,
  Underline,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

function normalizeUrl(raw: string): string | null {
  const value = raw.trim();
  if (!value) return null;
  try {
    return new URL(value).toString();
  } catch {
    if (value.includes(".") && !value.includes(" ")) {
      try {
        return new URL(`https://${value}`).toString();
      } catch {
        return null;
      }
    }
    return null;
  }
}

function ToolbarIconButton({
  label,
  shortcut,
  active,
  disabled,
  onClick,
  children,
}: {
  label: string;
  shortcut?: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            type="button"
            disabled={disabled}
            onClick={onClick}
            aria-label={label}
            aria-pressed={active}
            className={cn("h-8 w-8 p-0 sm:h-9 sm:w-9", active && "bg-accent")}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>
        <span>{label}</span>
        {shortcut && (
          <span className="ml-1 text-xs opacity-70">{shortcut}</span>
        )}
      </TooltipContent>
    </Tooltip>
  );
}

function LinkToolbarPopover({ editor }: { editor: Editor | null }) {
  const [open, setOpen] = React.useState(false);
  const [url, setUrl] = React.useState("");

  const currentHref = editor?.getAttributes("link").href as string | undefined;

  return (
    <Popover
      open={open}
      onOpenChange={(nextOpen) => {
        if (nextOpen) {
          setUrl(currentHref ?? "");
        }
        setOpen(nextOpen);
      }}
    >
      <Tooltip>
        <TooltipTrigger
          render={
            <PopoverTrigger
              render={
                <Button
                  variant="ghost"
                  size="sm"
                  type="button"
                  disabled={!editor?.can().chain().setLink({ href: "" }).run()}
                  className={cn(
                    "h-8 w-max px-3 font-normal",
                    editor?.isActive("link") && "bg-accent"
                  )}
                />
              }
            />
          }
        >
          <span className="mr-1.5 text-base">↗</span>
          <span className="underline underline-offset-4">Link</span>
        </TooltipTrigger>
        <TooltipContent>
          <span>Link</span>
        </TooltipContent>
      </Tooltip>
      <PopoverContent className="relative w-72 px-3 py-2.5">
        <Button
          variant="ghost"
          size="icon-xs"
          type="button"
          aria-label="Close link popover"
          className="absolute top-2.5 right-2.5"
          onClick={() => setOpen(false)}
        >
          <X className="size-3.5" />
        </Button>
        <div className="space-y-2.5">
          <div>
            <Label htmlFor="note-link-url">Link</Label>
            <p className="text-muted-foreground text-xs">
              Attach a link to the selected text
            </p>
          </div>
          <Input
            id="note-link-url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://example.com"
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                const normalized = normalizeUrl(url);
                if (normalized) {
                  editor?.chain().focus().setLink({ href: normalized }).run();
                  setOpen(false);
                }
              }
            }}
          />
          <div className="flex items-center justify-end gap-2">
            {currentHref && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="text-muted-foreground h-8"
                onClick={() => {
                  editor?.chain().focus().unsetLink().run();
                  setUrl("");
                  setOpen(false);
                }}
              >
                <Trash2 className="mr-1.5 size-3.5" />
                Remove
              </Button>
            )}
            <Button
              type="button"
              size="sm"
              className="h-8"
              onClick={() => {
                const normalized = normalizeUrl(url);
                if (normalized) {
                  editor?.chain().focus().setLink({ href: normalized }).run();
                  setOpen(false);
                }
              }}
            >
              {currentHref ? "Update" : "Confirm"}
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function EditorToolbar({
  editor,
  className,
}: {
  editor: Editor | null;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-background sticky top-0 z-20 hidden w-full border-b sm:block",
        className
      )}
    >
      <TooltipProvider>
        <ScrollArea className="h-fit py-0.5">
          <div className="flex items-center gap-1 px-2">
            <ToolbarIconButton
              label="Bold"
              shortcut="(cmd + b)"
              active={editor?.isActive("bold")}
              disabled={!editor?.can().chain().focus().toggleBold().run()}
              onClick={() => editor?.chain().focus().toggleBold().run()}
            >
              <Bold className="size-4" />
            </ToolbarIconButton>
            <ToolbarIconButton
              label="Italic"
              shortcut="(cmd + i)"
              active={editor?.isActive("italic")}
              disabled={!editor?.can().chain().focus().toggleItalic().run()}
              onClick={() => editor?.chain().focus().toggleItalic().run()}
            >
              <Italic className="size-4" />
            </ToolbarIconButton>
            <ToolbarIconButton
              label="Underline"
              shortcut="(cmd + u)"
              active={editor?.isActive("underline")}
              disabled={!editor?.can().chain().focus().toggleUnderline().run()}
              onClick={() => editor?.chain().focus().toggleUnderline().run()}
            >
              <Underline className="size-4" />
            </ToolbarIconButton>
            <ToolbarIconButton
              label="Strikethrough"
              shortcut="(cmd + shift + x)"
              active={editor?.isActive("strike")}
              disabled={!editor?.can().chain().focus().toggleStrike().run()}
              onClick={() => editor?.chain().focus().toggleStrike().run()}
            >
              <Strikethrough className="size-4" />
            </ToolbarIconButton>
            <LinkToolbarPopover editor={editor} />
            <Separator orientation="vertical" className="mx-1 h-6 self-center" />
            <ToolbarIconButton
              label="Bullet list"
              active={editor?.isActive("bulletList")}
              disabled={!editor?.can().chain().focus().toggleBulletList().run()}
              onClick={() => editor?.chain().focus().toggleBulletList().run()}
            >
              <List className="size-4" />
            </ToolbarIconButton>
            <ToolbarIconButton
              label="Ordered list"
              active={editor?.isActive("orderedList")}
              disabled={!editor?.can().chain().focus().toggleOrderedList().run()}
              onClick={() => editor?.chain().focus().toggleOrderedList().run()}
            >
              <ListOrdered className="size-4" />
            </ToolbarIconButton>
            <Separator orientation="vertical" className="mx-1 h-6 self-center" />
          </div>
          <ScrollBar className="hidden" orientation="horizontal" />
        </ScrollArea>
      </TooltipProvider>
    </div>
  );
}

export function NotesEditor({
  className,
  value,
  onChange,
  onTextChange,
  placeholder,
  autofocus = false,
  editorContentClassName,
}: {
  className?: string;
  value: string;
  onChange: (html: string) => void;
  onTextChange?: (text: string) => void;
  placeholder?: string;
  autofocus?: boolean;
  editorContentClassName?: string;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        orderedList: {
          HTMLAttributes: { class: "list-decimal ps-5 my-2" },
        },
        bulletList: {
          HTMLAttributes: { class: "list-disc ps-5 my-2" },
        },
        heading: {
          levels: [1, 2, 3, 4],
        },
        link: {
          openOnClick: false,
        },
      }),
      Placeholder.configure({
        emptyNodeClass: "is-editor-empty",
        placeholder: placeholder ?? "Write, type '/' for commands",
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      Image,
    ],
    content: value || "",
    autofocus,
    editorProps: {
      attributes: {
        class: "max-w-full focus:outline-none text-sm leading-relaxed",
      },
    },
    onUpdate: ({ editor: instance }) => {
      onChange(instance.getHTML());
      onTextChange?.(instance.getText({ blockSeparator: "\n" }));
    },
  });

  if (!editor) return null;

  return (
    <div
      className={cn(
        "bg-card relative max-h-[calc(100dvh-16rem)] w-full overflow-hidden overflow-y-auto rounded-lg border",
        className
      )}
    >
      <EditorToolbar editor={editor} />
      <EditorContent
        editor={editor}
        className={cn(
          "min-h-60 w-full min-w-full cursor-text [&_.ProseMirror]:min-h-52 [&_.ProseMirror]:outline-none [&_.ProseMirror_p.is-editor-empty:first-child::before]:pointer-events-none [&_.ProseMirror_p.is-editor-empty:first-child::before]:float-left [&_.ProseMirror_p.is-editor-empty:first-child::before]:h-0 [&_.ProseMirror_p.is-editor-empty:first-child::before]:text-muted-foreground [&_.ProseMirror_p.is-editor-empty:first-child::before]:content-[attr(data-placeholder)]",
          editorContentClassName
        )}
      />
      <EditorToolbar
        editor={editor}
        className="max-sm:block sm:hidden! max-sm:top-auto max-sm:bottom-0 max-sm:border-t max-sm:border-b-0"
      />
    </div>
  );
}
