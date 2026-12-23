"use client";

import * as React from "react";
import {
  HOSPITAL_ANCHOR_DATE,
  PLANNED_CALENDAR_APPOINTMENTS,
} from "@/data/hospital";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const ANCHOR_YEAR = HOSPITAL_ANCHOR_DATE.getFullYear();
const ANCHOR_MONTH = HOSPITAL_ANCHOR_DATE.getMonth();

const APPOINTMENT_DAYS = Array.from(
  new Set(PLANNED_CALENDAR_APPOINTMENTS.map((item) => item.day))
).map((day) => new Date(ANCHOR_YEAR, ANCHOR_MONTH, day));

export function PlannedCalendar() {
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(
    HOSPITAL_ANCHOR_DATE
  );

  const dayAppointments = React.useMemo(() => {
    if (!selectedDate) return [];
    if (
      selectedDate.getFullYear() !== ANCHOR_YEAR ||
      selectedDate.getMonth() !== ANCHOR_MONTH
    ) {
      return [];
    }
    const day = selectedDate.getDate();
    return PLANNED_CALENDAR_APPOINTMENTS.filter((item) => item.day === day);
  }, [selectedDate]);

  return (
    <Card className="h-full py-0">
      <CardContent className="p-0">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={setSelectedDate}
          today={HOSPITAL_ANCHOR_DATE}
          defaultMonth={HOSPITAL_ANCHOR_DATE}
          modifiers={{ hasAppointment: APPOINTMENT_DAYS }}
          modifiersClassNames={{
            hasAppointment:
              "relative after:pointer-events-none after:z-20 after:absolute after:bottom-1 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-primary after:content-[''] data-[selected=true]:after:bg-primary-foreground",
          }}
          className="w-full! **:[[role=gridcell]_button]:h-10! **:[[role=gridcell]]:h-10!"
        />

        <Separator />

        <div className="flex flex-col divide-y">
          {dayAppointments.map((item) => (
            <div key={item.id} className="w-full">
              <div className="flex items-center px-(--card-spacing) py-3">
                <Avatar className="size-8 shrink-0">
                  <AvatarImage src={item.avatar} alt={item.description} />
                  <AvatarFallback>{item.initials}</AvatarFallback>
                </Avatar>
                <div className="ms-3 min-w-0 space-y-1">
                  <p className="truncate text-sm leading-none font-medium">
                    {item.title}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {item.description} at {item.hour}
                  </p>
                </div>
                <span className="ms-auto inline-flex shrink-0 items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium capitalize">
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      item.statusColor === "success"
                        ? "bg-emerald-500"
                        : "bg-amber-500"
                    )}
                  />
                  {item.status}
                </span>
              </div>
            </div>
          ))}

          {dayAppointments.length === 0 && (
            <div className="text-muted-foreground px-4 py-8 text-center text-sm">
              No appointments for this day
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
