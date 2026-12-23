"use client";

import * as React from "react";
import {
  Mic,
  Paperclip,
  Plus,
  PlusCircle,
  Search,
  Send,
  Smile,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useChatStore } from "@/components/apps/chat/chat-store";

const EMOJI_GROUPS = [
  {
    id: "smileys",
    label: "Smileys",
    icon: "😀",
    emojis: [
      ["😀", "grinning happy smile"],
      ["😄", "smile joy laugh"],
      ["😂", "joy tears laugh"],
      ["🥰", "love hearts adore"],
      ["😍", "heart eyes love"],
      ["🤩", "star struck wow"],
      ["😎", "cool sunglasses"],
      ["🥳", "party celebrate"],
      ["🤔", "thinking hmm"],
      ["🙌", "raised hands celebrate"],
      ["👏", "clap applause"],
      ["🔥", "fire hot"],
      ["✨", "sparkles"],
      ["💯", "hundred perfect"],
      ["😢", "cry sad"],
      ["😴", "sleep"],
    ],
  },
  {
    id: "gestures",
    label: "Gestures",
    icon: "👍",
    emojis: [
      ["👍", "thumbs up like yes"],
      ["👎", "thumbs down dislike no"],
      ["👌", "ok perfect"],
      ["✌️", "victory peace"],
      ["👋", "wave hello bye"],
      ["🤝", "handshake deal"],
      ["🙏", "pray thanks"],
      ["💪", "muscle strong"],
      ["🫶", "heart hands"],
    ],
  },
  {
    id: "objects",
    label: "Objects",
    icon: "💡",
    emojis: [
      ["💡", "light bulb idea"],
      ["📎", "paperclip"],
      ["📌", "pushpin"],
      ["📅", "calendar"],
      ["💻", "laptop"],
      ["☕", "coffee"],
      ["🎉", "party popper"],
      ["🚀", "rocket"],
      ["❤️", "red heart love"],
      ["✅", "check done"],
    ],
  },
] as const;

function EmojiPicker({
  onSelect,
  trigger,
}: {
  onSelect: (emoji: string) => void;
  trigger: React.ReactElement;
}) {
  const [tab, setTab] = React.useState<string>(EMOJI_GROUPS[0].id);
  const [query, setQuery] = React.useState("");
  const current =
    EMOJI_GROUPS.find((g) => g.id === tab) ?? EMOJI_GROUPS[0];
  const term = query.trim().toLowerCase();
  const matches = term
    ? EMOJI_GROUPS.flatMap((g) =>
        g.emojis.filter(([, keywords]) => keywords.includes(term))
      )
    : null;

  return (
    <Popover onOpenChange={(open) => !open && setQuery("")}>
      <PopoverTrigger render={trigger} />
      <PopoverContent side="top" align="end" className="w-72 p-0">
        <div className="border-b p-2">
          <div className="relative">
            <Search className="text-muted-foreground absolute start-2.5 top-1/2 size-3.5 -translate-y-1/2" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search emojis..."
              className="h-8 ps-8 text-sm"
            />
          </div>
        </div>
        {matches ? (
          <div className="grid max-h-48 grid-cols-8 gap-0.5 overflow-y-auto p-2">
            {matches.length > 0 ? (
              matches.map(([emoji], idx) => (
                <button
                  key={`${emoji}-${idx}`}
                  type="button"
                  onClick={() => onSelect(emoji)}
                  className="hover:bg-muted flex size-8 cursor-pointer items-center justify-center rounded-md text-lg"
                >
                  {emoji}
                </button>
              ))
            ) : (
              <div className="text-muted-foreground col-span-8 py-6 text-center text-sm">
                No emoji found.
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="flex items-center gap-1 border-b p-1.5">
              {EMOJI_GROUPS.map((group) => (
                <Button
                  key={group.id}
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  title={group.label}
                  onClick={() => setTab(group.id)}
                  className={cn("text-base", group.id === tab && "bg-muted")}
                >
                  {group.icon}
                </Button>
              ))}
            </div>
            <div className="text-muted-foreground px-3 pt-2 text-xs font-medium">
              {current.label}
            </div>
            <div className="grid max-h-48 grid-cols-8 gap-0.5 overflow-y-auto p-2">
              {current.emojis.map(([emoji]) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => onSelect(emoji)}
                  className="hover:bg-muted flex size-8 cursor-pointer items-center justify-center rounded-md text-lg"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}

export function ChatFooter() {
  const sendMessage = useChatStore((s) => s.sendMessage);
  const sendImages = useChatStore((s) => s.sendImages);
  const sendAudio = useChatStore((s) => s.sendAudio);
  const sendVideo = useChatStore((s) => s.sendVideo);
  const sendFile = useChatStore((s) => s.sendFile);

  const [text, setText] = React.useState("");
  const [images, setImages] = React.useState<string[]>([]);
  const [recording, setRecording] = React.useState(false);
  const [seconds, setSeconds] = React.useState(0);

  const inputRef = React.useRef<HTMLTextAreaElement>(null);
  const fileRef = React.useRef<HTMLInputElement>(null);
  const recorderRef = React.useRef<MediaRecorder | null>(null);
  const chunksRef = React.useRef<Blob[]>([]);
  const cancelledRef = React.useRef(false);

  React.useEffect(() => {
    if (!recording) return;
    const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [recording]);

  const startRecording = async () => {
    if (recording) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      cancelledRef.current = false;
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        if (!cancelledRef.current && chunksRef.current.length > 0) {
          const blob = new Blob(chunksRef.current, {
            type: recorder.mimeType || "audio/webm",
          });
          sendAudio(URL.createObjectURL(blob));
        }
        setRecording(false);
      };
      recorderRef.current = recorder;
      recorder.start();
      setSeconds(0);
      setRecording(true);
    } catch {
      toast.error("Allow microphone access to record a voice message.");
    }
  };

  const stopRecording = (cancel: boolean) => {
    cancelledRef.current = cancel;
    recorderRef.current?.stop();
  };

  const submit = () => {
    const trimmed = text.trim();
    if (images.length > 0) {
      sendImages(images, trimmed || undefined);
      setImages([]);
      setText("");
      return;
    }
    if (trimmed) {
      sendMessage(trimmed);
      setText("");
    }
  };

  return (
    <div className="lg:px-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <input
          ref={fileRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => {
            const files = Array.from(e.target.files ?? []);
            const nextImgs: string[] = [];
            files.forEach((file) => {
              const url = URL.createObjectURL(file);
              if (file.type.startsWith("image/")) {
                nextImgs.push(url);
              } else if (file.type.startsWith("video/")) {
                sendVideo(url);
              } else {
                const size =
                  file.size < 1048576
                    ? `${Math.max(1, Math.round(file.size / 1024))}KB`
                    : `${(file.size / 1048576).toFixed(1)}MB`;
                sendFile(file.name, size, url);
              }
            });
            if (nextImgs.length > 0) setImages((prev) => [...prev, ...nextImgs]);
            e.target.value = "";
          }}
        />

        {images.length > 0 && (
          <div className="bg-muted/50 mb-2 flex flex-wrap items-center gap-3 rounded-lg border p-2">
            {images.map((src, idx) => (
              <div key={src} className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt="Selected attachment"
                  className="size-16 rounded-md border object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    URL.revokeObjectURL(src);
                    setImages((prev) => prev.filter((_, i) => i !== idx));
                  }}
                  aria-label="Remove image"
                  className="bg-foreground text-background absolute -end-1.5 -top-1.5 flex size-5 cursor-pointer items-center justify-center rounded-full"
                >
                  <X className="size-3" />
                </button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              className="size-16"
              onClick={() => fileRef.current?.click()}
              aria-label="Add more images"
            >
              <Plus />
            </Button>
          </div>
        )}

        {recording && (
          <div className="bg-background flex h-14 items-center gap-3 rounded-lg border px-4">
            <span className="relative flex size-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex size-3 rounded-full bg-red-500" />
            </span>
            <span className="text-sm tabular-nums">
              {Math.floor(seconds / 60)}:
              {String(seconds % 60).padStart(2, "0")}
            </span>
            <span className="text-muted-foreground text-sm">Recording...</span>
            <div className="ms-auto flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="rounded-full"
                onClick={() => stopRecording(true)}
                aria-label="Cancel recording"
              >
                <Trash2 />
              </Button>
              <Button type="button" onClick={() => stopRecording(false)}>
                <span className="hidden lg:inline">Send</span>
                <Send className="inline lg:hidden" />
              </Button>
            </div>
          </div>
        )}

        <div
          className={
            recording
              ? "hidden"
              : "bg-background focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 flex items-end gap-1 rounded-lg border p-2 transition-colors"
          }
        >
          <Textarea
            ref={inputRef}
            rows={1}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            className="max-h-40 min-h-9 flex-1 resize-none border-0 bg-transparent px-2 py-1.5 text-base! shadow-none focus-visible:ring-0 dark:bg-transparent"
            placeholder={
              images.length > 0 ? "Add a caption..." : "Type a message..."
            }
          />
          <div className="flex shrink-0 items-center">
            <EmojiPicker
              onSelect={(emoji) => {
                const el = inputRef.current;
                const start = el?.selectionStart ?? text.length;
                const end = el?.selectionEnd ?? start;
                setText(text.slice(0, start) + emoji + text.slice(end));
                requestAnimationFrame(() => {
                  if (!el) return;
                  el.focus();
                  const pos = start + emoji.length;
                  el.setSelectionRange(pos, pos);
                });
              }}
              trigger={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  aria-label="Emoji"
                >
                  <Smile />
                </Button>
              }
            />

            <div className="block lg:hidden">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="rounded-full"
                      aria-label="Attach"
                    />
                  }
                >
                  <PlusCircle className="size-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => fileRef.current?.click()}>
                    Attach file
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={startRecording}>
                    Record voice message
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="hidden lg:block">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="rounded-full"
                        aria-label="Attach file"
                        onClick={() => fileRef.current?.click()}
                      />
                    }
                  >
                    <Paperclip />
                  </TooltipTrigger>
                  <TooltipContent side="top">Attach file</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="rounded-full"
                        aria-label="Record voice message"
                        onClick={startRecording}
                      />
                    }
                  >
                    <Mic />
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    Record voice message
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            <Button
              type="submit"
              className="ms-3"
              disabled={!text.trim() && images.length === 0}
            >
              <span className="hidden lg:inline">Send</span>
              <Send className="inline lg:hidden" />
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
