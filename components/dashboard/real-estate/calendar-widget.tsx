"use client";

import * as React from "react";
import { format } from "date-fns";
import { REAL_ESTATE_CALENDAR_TASKS } from "@/data/real-estate";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const INITIAL_DATE = new Date(2025, 5, 2);
const DEFAULT_MONTH = new Date(2025, 5, 1);

export function RealEstateCalendarWidget() {
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(
    INITIAL_DATE
  );
  const [tab, setTab] = React.useState<string>("all");

  const scheduledDates = React.useMemo(() => {
    const seen = new Set<string>();
    const result: Date[] = [];
    for (const task of REAL_ESTATE_CALENDAR_TASKS) {
      const d = new Date(task.date.year, task.date.month, task.date.day);
      const key = `${task.date.year}-${task.date.month}-${task.date.day}`;
      if (!seen.has(key)) {
        seen.add(key);
        result.push(d);
      }
    }
    return result;
  }, []);

  const filteredTasks = React.useMemo(() => {
    return REAL_ESTATE_CALENDAR_TASKS.filter((task) => {
      if (!selectedDate) return false;
      const sameDay =
        task.date.year === selectedDate.getFullYear() &&
        task.date.month === selectedDate.getMonth() &&
        task.date.day === selectedDate.getDate();
      const matchesTab =
        tab === "all" || task.type === tab || task.type === "all";
      return sameDay && matchesTab;
    });
  }, [selectedDate, tab]);

  return (
    <Card>
      <CardContent className="p-0">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={setSelectedDate}
          defaultMonth={DEFAULT_MONTH}
          today={INITIAL_DATE}
          modifiers={{ hasSchedule: scheduledDates }}
          modifiersClassNames={{
            hasSchedule:
              "relative after:absolute after:bottom-1 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-primary after:content-['']",
          }}
          className="w-full! **:[[role=gridcell]_button]:h-10! **:[[role=gridcell]]:h-10!"
        />

        <div className="border-t p-4 pb-0">
          <Tabs value={tab} onValueChange={(v) => v && setTab(v)}>
            <TabsList className="w-full">
              <TabsTrigger value="all" className="flex-1">
                All
              </TabsTrigger>
              <TabsTrigger value="assigned" className="flex-1">
                Assigned
              </TabsTrigger>
              <TabsTrigger value="schedule" className="flex-1">
                My Schedule
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="max-h-56 divide-y overflow-y-auto">
          {filteredTasks.map((task) => {
            const taskDate = new Date(
              task.date.year,
              task.date.month,
              task.date.day
            );
            return (
              <div key={task.id} className="w-full p-4">
                <div className="flex items-start gap-3">
                  <div className="space-y-1">
                    <p className="leading-none font-medium">{task.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {task.address}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {format(taskDate, "MMM d, yyyy")}
                    </p>
                  </div>
                  <Badge
                    variant={
                      task.type === "assigned" ? "warning" : "secondary"
                    }
                    className="ms-auto capitalize"
                  >
                    {task.type === "schedule" ? "my schedule" : task.type}
                  </Badge>
                </div>
              </div>
            );
          })}

          {filteredTasks.length === 0 && (
            <div className="px-4 py-8 text-center text-sm text-muted-foreground">
              No tasks scheduled for{" "}
              {selectedDate ? format(selectedDate, "MMMM d, yyyy") : "this day"}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
