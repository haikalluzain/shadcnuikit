"use client";

import * as React from "react";
import {
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  Ellipsis,
  File as FileIcon,
  Play,
  X,
} from "lucide-react";
import { toast } from "sonner";
import type { ChatMessage } from "@/data/chats";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useChatStore } from "@/components/apps/chat/chat-store";

interface GalleryItem {
  type: "image" | "video";
  src: string;
  poster?: string;
}

function MediaGalleryDialog({
  items,
  index,
  onIndexChange,
}: {
  items: GalleryItem[];
  index: number | null;
  onIndexChange: (next: number | null) => void;
}) {
  const open = index !== null;
  const total = items.length;
  const safeIndex = index ?? 0;
  const current = items[safeIndex];

  const go = React.useCallback(
    (target: number) => {
      if (total === 0) return;
      onIndexChange(((target % total) + total) % total);
    },
    [total, onIndexChange]
  );

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(safeIndex + 1);
      if (e.key === "ArrowLeft") go(safeIndex - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, safeIndex, go]);

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onIndexChange(null)}>
      <DialogContent
        showCloseButton={false}
        className="h-dvh max-h-none w-screen max-w-none gap-0 rounded-none border-none bg-black/95 p-0 shadow-none sm:max-w-none"
      >
        <DialogTitle className="sr-only">Media gallery</DialogTitle>
        <div className="flex h-full min-h-0 flex-col">
          <div className="flex flex-none items-center justify-between p-4 text-white">
            <span className="text-sm tabular-nums">
              {total > 1 ? `${safeIndex + 1} / ${total}` : ""}
            </span>
            <button
              type="button"
              onClick={() => onIndexChange(null)}
              aria-label="Close gallery"
              className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            >
              <X className="size-5" />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4">
            {current?.type === "video" && current.src ? (
              <video
                key={current.src}
                src={current.src}
                poster={current.poster}
                controls
                autoPlay
                className="h-full w-full object-contain"
              />
            ) : current?.poster || current?.src ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={current.src || current.poster}
                alt={`Media ${safeIndex + 1} of ${total}`}
                className="max-h-full max-w-full object-contain"
              />
            ) : null}
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(safeIndex - 1)}
                  aria-label="Previous media"
                  className="absolute start-4 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <ChevronLeft className="size-6" />
                </button>
                <button
                  type="button"
                  onClick={() => go(safeIndex + 1)}
                  aria-label="Next media"
                  className="absolute end-4 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <ChevronRight className="size-6" />
                </button>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function MessageStatusIcon({
  status,
}: {
  status: "read" | "forwarded" | "sent";
}) {
  if (status === "read") {
    return <CheckCheck className="size-4 shrink-0 text-sky-500" />;
  }
  if (status === "forwarded") {
    return <CheckCheck className="text-muted-foreground size-4 shrink-0" />;
  }
  return <Check className="text-muted-foreground size-4 shrink-0" />;
}

export function BubbleGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bubble-group"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  );
}

function Bubble({
  variant = "default",
  align = "start",
  className,
  children,
}: {
  variant?: "default" | "muted" | "ghost";
  align?: "start" | "end";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      data-slot="bubble"
      data-variant={variant}
      data-align={align}
      className={cn(
        "group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 data-[align=end]:self-end",
        variant === "default" &&
          "*:data-[slot=bubble-content]:bg-primary *:data-[slot=bubble-content]:text-primary-foreground",
        variant === "muted" && "*:data-[slot=bubble-content]:bg-muted",
        variant === "ghost" &&
          "max-w-full border-none *:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:bg-transparent *:data-[slot=bubble-content]:p-0",
        className
      )}
    >
      {children}
    </div>
  );
}

function BubbleContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bubble-content"
      className={cn(
        "w-fit max-w-full min-w-0 overflow-hidden rounded-xl border border-transparent px-3 py-2 text-sm leading-relaxed wrap-break-word group-data-[align=end]/bubble:self-end",
        className
      )}
      {...props}
    />
  );
}

function MessageRow({
  message,
  children,
}: {
  message: ChatMessage;
  children: React.ReactNode;
}) {
  const own = Boolean(message.own_message);
  return (
    <div className={cn("flex w-full flex-col gap-1", own && "items-end")}>
      <div
        className={cn(
          "group/message flex w-full items-center gap-1",
          own && "flex-row-reverse"
        )}
      >
        {children}
      </div>
      <div className="text-muted-foreground flex items-center gap-1 text-xs">
        {message.time && <time>{message.time}</time>}
        {own && <MessageStatusIcon status={message.read ? "read" : "sent"} />}
      </div>
    </div>
  );
}

function MessageActions({ message }: { message: ChatMessage }) {
  const deleteMessage = useChatStore((s) => s.deleteMessage);
  const own = Boolean(message.own_message);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            size="icon-xs"
            variant="ghost"
            aria-label="Message actions"
            className="text-muted-foreground shrink-0 transition-opacity data-[popup-open]:opacity-100 lg:opacity-0 lg:group-hover/message:opacity-100 lg:focus-visible:opacity-100"
          />
        }
      >
        <Ellipsis />
      </DropdownMenuTrigger>
      <DropdownMenuContent align={own ? "end" : "start"}>
        <DropdownMenuGroup>
          {message.content && (
            <DropdownMenuItem
              onClick={() => {
                navigator.clipboard
                  ?.writeText(message.content ?? "")
                  .then(() => toast.success("Message copied"))
                  .catch(() => toast.error("Could not copy the message"));
              }}
            >
              Copy text
            </DropdownMenuItem>
          )}
          <DropdownMenuItem
            variant="destructive"
            onClick={() => deleteMessage(message.id)}
          >
            Delete
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function ChatBubble({
  message,
  sender,
}: {
  message: ChatMessage;
  sender?: string;
}) {
  const [galleryIndex, setGalleryIndex] = React.useState<number | null>(null);
  const own = Boolean(message.own_message);
  const align = own ? "end" : "start";

  const senderLabel = sender ? (
    <span className="text-muted-foreground px-1 text-xs font-medium">
      {sender}
    </span>
  ) : null;

  if (message.type === "text") {
    return (
      <MessageRow message={message}>
        <Bubble
          variant={own ? "default" : "muted"}
          align={align}
          className="lg:max-w-[60%]"
        >
          {senderLabel}
          <BubbleContent className="whitespace-pre-wrap">
            {message.content}
          </BubbleContent>
        </Bubble>
        <MessageActions message={message} />
      </MessageRow>
    );
  }

  if (message.type === "file") {
    return (
      <MessageRow message={message}>
        <Bubble variant="muted" align={align}>
          {senderLabel}
          <BubbleContent className="p-3">
            <div className="flex items-start gap-3">
              <div className="bg-background flex size-10 shrink-0 items-center justify-center rounded-lg border">
                <FileIcon className="size-5 opacity-70" strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-medium">
                  {message.data?.file_name}
                </div>
                <div className="text-muted-foreground text-xs">
                  {message.data?.size}
                </div>
                <div className="mt-3 flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toast.success(`Preparing ${message.data?.file_name}`)}
                  >
                    Download
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toast.info("Preview is available in the full app")}
                  >
                    Preview
                  </Button>
                </div>
              </div>
            </div>
          </BubbleContent>
        </Bubble>
        <MessageActions message={message} />
      </MessageRow>
    );
  }

  if (message.type === "video") {
    const items: GalleryItem[] = [
      {
        type: "video",
        src: message.data?.path ?? "",
        poster: message.data?.cover,
      },
    ];
    return (
      <MessageRow message={message}>
        <Bubble variant="ghost" align={align}>
          {senderLabel}
          <BubbleContent className="w-56 max-w-full">
            <button
              type="button"
              aria-label="Play video"
              onClick={() => setGalleryIndex(0)}
              className="focus-visible:ring-ring/50 relative block w-full cursor-pointer overflow-hidden rounded-xl outline-none focus-visible:ring-3"
            >
              {message.data?.cover ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={message.data.cover}
                  className="aspect-4/3 w-full object-cover"
                  alt="Video preview"
                />
              ) : (
                <div className="aspect-4/3 w-full bg-zinc-900" />
              )}
              <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors hover:bg-black/10">
                <span className="flex size-12 items-center justify-center rounded-full bg-black/50">
                  <Play className="size-5 text-white" />
                </span>
              </span>
              {message.data?.duration && (
                <span className="absolute end-2 bottom-2 rounded-md bg-black/60 px-1.5 py-0.5 text-xs font-medium text-white">
                  {message.data.duration}
                </span>
              )}
            </button>
          </BubbleContent>
        </Bubble>
        <MessageActions message={message} />
        <MediaGalleryDialog
          items={items}
          index={galleryIndex}
          onIndexChange={setGalleryIndex}
        />
      </MessageRow>
    );
  }

  if (message.type === "sound") {
    return (
      <MessageRow message={message}>
        <Bubble variant="muted" align={align}>
          {senderLabel}
          <BubbleContent className="p-2">
            <div className="flex flex-col gap-2">
              {message.content && (
                <div className="px-1 pt-1">{message.content}</div>
              )}
              {message.data?.path ? (
                <audio
                  className="w-60 max-w-full sm:w-80"
                  controls
                  src={message.data.path}
                />
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    toast.info("Voice note playback unavailable offline")
                  }
                  className="flex w-60 max-w-full items-center gap-2.5 rounded-lg px-1.5 py-1 text-left transition-opacity hover:opacity-80 sm:w-72"
                >
                  <span className="bg-background flex size-8 shrink-0 items-center justify-center rounded-full border">
                    <Play className="ms-0.5 size-3.5 fill-current" />
                  </span>
                  <span className="flex flex-1 items-center gap-0.5" aria-hidden="true">
                    {[30, 65, 45, 90, 55, 75, 40, 85, 60, 35, 70, 50, 80, 45, 65, 30, 55, 75, 40, 60].map((h, idx) => (
                      <span
                        key={idx}
                        className="bg-foreground/30 w-1 flex-1 rounded-full"
                        style={{ height: `${Math.round((h / 100) * 20)}px` }}
                      />
                    ))}
                  </span>
                  <span className="text-muted-foreground shrink-0 text-xs tabular-nums">
                    {message.data?.duration ?? "0:18"}
                  </span>
                </button>
              )}
            </div>
          </BubbleContent>
        </Bubble>
        <MessageActions message={message} />
      </MessageRow>
    );
  }

  if (message.type === "image") {
    const images = message.data?.images ?? [];
    const shown = images.slice(0, 4);
    const items: GalleryItem[] = images.map((src) => ({ type: "image", src }));

    return (
      <MessageRow message={message}>
        <Bubble variant="muted" align={align}>
          {senderLabel}
          <BubbleContent className="p-1.5">
            <div className="flex flex-col gap-1.5">
              {message.content && (
                <div className="px-1.5 pt-1">{message.content}</div>
              )}
              <div
                className={cn(
                  "grid gap-1.5",
                  images.length > 1
                    ? "w-64 grid-cols-2 sm:w-80"
                    : "w-56 grid-cols-1"
                )}
              >
                {shown.map((src, idx) => (
                  <figure
                    key={`${src}-${idx}`}
                    className="relative cursor-pointer overflow-hidden rounded-lg transition-opacity hover:opacity-90"
                    onClick={() => setGalleryIndex(idx)}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      className="aspect-4/3 w-full object-cover"
                      alt="Shared attachment"
                    />
                    {idx === 3 && images.length > 4 && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-2xl font-semibold text-white">
                        +{images.length - shown.length}
                      </div>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          </BubbleContent>
        </Bubble>
        <MessageActions message={message} />
        <MediaGalleryDialog
          items={items}
          index={galleryIndex}
          onIndexChange={setGalleryIndex}
        />
      </MessageRow>
    );
  }

  return null;
}
