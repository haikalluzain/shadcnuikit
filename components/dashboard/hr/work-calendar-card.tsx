"use client";

import * as React from "react";
import {
  CalendarDays,
  CalendarOff,
  ChevronRight,
  ClipboardCheck,
  Coffee,
  MonitorPlay,
  Phone,
  Presentation,
  Users,
  Video,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  HR_CALENDAR_DAYS,
  HR_CALENDAR_EVENTS,
  type WorkCalendarEvent,
} from "@/data/hr";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const EVENT_ICONS: Record<WorkCalendarEvent["type"], typeof Video> = {
  video: Video,
  webinar: MonitorPlay,
  call: Phone,
  room: Presentation,
  sync: Users,
  review: ClipboardCheck,
  casual: Coffee,
};

export function WorkCalendarCard() {
  const [selectedDay, setSelectedDay] = React.useState<number>(3);
  const events = HR_CALENDAR_EVENTS[selectedDay] ?? [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Work Calendar</CardTitle>
        <CardAction>
          <CalendarDays className="size-4 text-muted-foreground" />
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="mb-4 grid grid-cols-7 gap-1.5">
          {HR_CALENDAR_DAYS.map((d) => {
            const active = d.day === selectedDay;
            return (
              <button
                key={d.day}
                type="button"
                onClick={() => setSelectedDay(d.day)}
                aria-pressed={active}
                className="group flex cursor-pointer flex-col items-center gap-2"
              >
                <span
                  className={cn(
                    "flex h-9 w-full items-center justify-center rounded-md text-sm tabular-nums transition-colors",
                    active
                      ? "bg-primary font-medium text-primary-foreground"
                      : "text-muted-foreground group-hover:bg-muted"
                  )}
                >
                  {d.day}
                </span>
                <span
                  className={cn(
                    "text-xs transition-colors",
                    active
                      ? "font-medium text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {d.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="divide-y border-t">
          {events.length > 0 ? (
            events.map((event) => {
              const Icon = EVENT_ICONS[event.type];
              return (
                <button
                  key={event.title}
                  type="button"
                  onClick={() =>
                    toast.info(`${event.title} · ${event.place} (${event.time})`)
                  }
                  className="group -mx-2 flex w-[calc(100%+1rem)] cursor-pointer items-center gap-3 rounded-md px-2 py-2.5 text-start transition-colors hover:bg-muted/50"
                >
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-foreground">
                    <Icon className="size-4" />
                  </div>
                  <div className="min-w-0 grow">
                    <p className="truncate text-sm font-medium">{event.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {event.place}
                      <span className="mx-1.5 inline-block size-1 rounded-full bg-current align-middle opacity-40" />
                      {event.time}
                    </p>
                  </div>
                  <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </button>
              );
            })
          ) : (
            <div
              data-slot="empty"
              className="mt-4 flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-6 py-8 text-center"
            >
              <div className="flex max-w-sm flex-col items-center gap-2 text-center">
                <div className="mb-1 flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                  <CalendarOff className="size-5" />
                </div>
                <div className="text-sm/relaxed text-muted-foreground">
                  No meetings scheduled for this day.
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
