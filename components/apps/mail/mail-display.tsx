"use client";

import * as React from "react";
import { addDays, addHours, format, nextSaturday } from "date-fns";
import { toast } from "sonner";
import {
  Archive,
  ArchiveX,
  Clock,
  Forward,
  MoreVertical,
  MousePointerClick,
  Reply,
  ReplyAll,
  Trash2,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { MailItem } from "@/data/mail";
import { useMailStore } from "./mail-store";

function MailToolbarButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            disabled={disabled}
            onClick={onClick}
          />
        }
      >
        {children}
        <span className="sr-only">{label}</span>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

export function MailDisplay({ mail }: { mail: MailItem | null }) {
  const { markRead, moveMail, toggleStar, toggleMute } = useMailStore();
  const [replyText, setReplyText] = React.useState("");
  const [snoozeOpen, setSnoozeOpen] = React.useState(false);
  const today = React.useMemo(() => new Date(), []);

  const handleSnooze = (label: string) => {
    setSnoozeOpen(false);
    if (mail) {
      toast.success(`Snoozed "${mail.subject}" until ${label}`);
    }
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-[52px] shrink-0 items-center gap-2 px-2">
        <div className="flex items-center gap-2">
          <MailToolbarButton
            label="Archive"
            disabled={!mail}
            onClick={() => {
              if (!mail) return;
              moveMail(mail.id, "archive");
              toast.success("Moved to Archive");
            }}
          >
            <Archive />
          </MailToolbarButton>
          <MailToolbarButton
            label="Move to junk"
            disabled={!mail}
            onClick={() => {
              if (!mail) return;
              moveMail(mail.id, "junk");
              toast.success("Moved to Junk");
            }}
          >
            <ArchiveX />
          </MailToolbarButton>
          <MailToolbarButton
            label="Move to trash"
            disabled={!mail}
            onClick={() => {
              if (!mail) return;
              moveMail(mail.id, "trash");
              toast.success("Moved to Trash");
            }}
          >
            <Trash2 />
          </MailToolbarButton>
        </div>

        <Separator orientation="vertical" />

        <Tooltip>
          <Popover open={snoozeOpen} onOpenChange={setSnoozeOpen}>
            <TooltipTrigger
              render={
                <PopoverTrigger
                  render={<Button variant="ghost" size="icon" disabled={!mail} />}
                />
              }
            >
              <Clock />
              <span className="sr-only">Snooze</span>
            </TooltipTrigger>
            <PopoverContent className="flex w-auto flex-col p-0 sm:w-[535px] sm:flex-row">
              <div className="flex flex-col gap-2 border-b px-2 py-4 sm:border-r sm:border-b-0">
                <div className="px-4 text-sm font-medium">Snooze until</div>
                <div className="grid min-w-[240px] gap-1">
                  <Button
                    variant="ghost"
                    className="justify-start font-normal"
                    onClick={() => handleSnooze("later today")}
                  >
                    Later today
                    <span
                      className="text-muted-foreground ml-auto"
                      suppressHydrationWarning
                    >
                      {format(addHours(today, 4), "E, h:mm b")}
                    </span>
                  </Button>
                  <Button
                    variant="ghost"
                    className="justify-start font-normal"
                    onClick={() => handleSnooze("tomorrow")}
                  >
                    Tomorrow
                    <span
                      className="text-muted-foreground ml-auto"
                      suppressHydrationWarning
                    >
                      {format(addDays(today, 1), "E, h:mm b")}
                    </span>
                  </Button>
                  <Button
                    variant="ghost"
                    className="justify-start font-normal"
                    onClick={() => handleSnooze("this weekend")}
                  >
                    This weekend
                    <span
                      className="text-muted-foreground ml-auto"
                      suppressHydrationWarning
                    >
                      {format(nextSaturday(today), "E, h:mm b")}
                    </span>
                  </Button>
                  <Button
                    variant="ghost"
                    className="justify-start font-normal"
                    onClick={() => handleSnooze("next week")}
                  >
                    Next week
                    <span
                      className="text-muted-foreground ml-auto"
                      suppressHydrationWarning
                    >
                      {format(addDays(today, 7), "E, h:mm b")}
                    </span>
                  </Button>
                </div>
              </div>
              <div className="p-2">
                <Calendar
                  mode="single"
                  onSelect={(date) => {
                    if (date) handleSnooze(format(date, "MMM d"));
                  }}
                />
              </div>
            </PopoverContent>
          </Popover>
          <TooltipContent>Snooze</TooltipContent>
        </Tooltip>

        <div className="ml-auto flex items-center gap-2">
          <MailToolbarButton
            label="Reply"
            disabled={!mail}
            onClick={() => toast.info("Use the reply box below")}
          >
            <Reply />
          </MailToolbarButton>
          <MailToolbarButton
            label="Reply all"
            disabled={!mail}
            onClick={() => toast.info("Replying to all recipients")}
          >
            <ReplyAll />
          </MailToolbarButton>
          <MailToolbarButton
            label="Forward"
            disabled={!mail}
            onClick={() => toast.info("Forward draft ready")}
          >
            <Forward />
          </MailToolbarButton>
        </div>

        <Separator orientation="vertical" />

        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" size="icon" disabled={!mail} />}
          >
            <MoreVertical />
            <span className="sr-only">More</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() => {
                if (!mail) return;
                markRead(mail.id, !mail.read);
                toast.success(mail.read ? "Marked as unread" : "Marked as read");
              }}
            >
              {mail?.read ? "Mark as unread" : "Mark as read"}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                if (!mail) return;
                toggleStar(mail.id);
                toast.success(mail.starred ? "Star removed" : "Thread starred");
              }}
            >
              {mail?.starred ? "Unstar thread" : "Star thread"}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => toast.info("Label picker coming soon")}
            >
              Add label
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                if (!mail) return;
                toggleMute(mail.id);
                toast.success(mail.muted ? "Thread unmuted" : "Thread muted");
              }}
            >
              {mail?.muted ? "Unmute thread" : "Mute thread"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Separator />

      {mail ? (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex items-start gap-3 p-4">
            <div className="flex items-start gap-4 text-sm">
              <Avatar>
                <AvatarImage src={mail.avatar} alt={mail.name} />
                <AvatarFallback>
                  {mail.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="grid gap-1">
                <div className="font-semibold">{mail.name}</div>
                <div className="line-clamp-1 text-xs">{mail.subject}</div>
                <div className="line-clamp-1 text-xs">
                  <span className="font-medium">Reply-To:</span> {mail.email}
                </div>
              </div>
            </div>
            {mail.date && (
              <div
                className="text-muted-foreground ml-auto shrink-0 text-xs"
                suppressHydrationWarning
              >
                {format(new Date(mail.date), "PPpp")}
              </div>
            )}
          </div>

          <Separator />

          <div className="flex-1 overflow-y-auto p-4 text-sm leading-relaxed whitespace-pre-wrap">
            {mail.text}
          </div>

          <Separator className="mt-auto" />

          <div className="p-4">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (!replyText.trim()) return;
                toast.success(`Reply sent to ${mail.name}`);
                setReplyText("");
              }}
            >
              <div className="grid gap-4">
                <Textarea
                  className="min-h-20 p-3"
                  placeholder={`Reply ${mail.name}...`}
                  value={replyText}
                  onChange={(event) => setReplyText(event.target.value)}
                />
                <div className="flex items-center">
                  <Label
                    htmlFor="mail-mute-thread"
                    className="flex items-center gap-2 text-xs font-normal"
                  >
                    <Switch
                      id="mail-mute-thread"
                      aria-label="Mute thread"
                      checked={Boolean(mail.muted)}
                      onCheckedChange={() => toggleMute(mail.id)}
                    />
                    Mute this thread
                  </Label>
                  <Button
                    type="submit"
                    size="sm"
                    className="ml-auto"
                    disabled={!replyText.trim()}
                  >
                    Send
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      ) : (
        <div className="text-muted-foreground flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
          <MousePointerClick className="size-8 opacity-50" />
          No message selected
        </div>
      )}
    </div>
  );
}
