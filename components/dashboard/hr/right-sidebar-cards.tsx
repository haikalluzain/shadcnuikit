"use client";

import { toast } from "sonner";
import {
  HR_HEATMAP_DAYS,
  HR_HEATMAP_ROWS,
  HR_UPCOMING_TIME_OFF,
} from "@/data/hr";
import { HrCardOptionsMenu } from "@/components/dashboard/hr/card-options-menu";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function NextAgendaCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Next Agenda</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
        <div>
          <p className="text-sm font-medium">Monthly Evaluation</p>
          <p className="text-xs text-muted-foreground">
            Today, 08:30 AM - 10:30 AM
          </p>
        </div>

        <div className="flex items-center gap-3">
          <AvatarGroup>
            {["P1", "P2", "P3", "P4"].map((label) => (
              <Avatar key={label}>
                <AvatarFallback>{label}</AvatarFallback>
              </Avatar>
            ))}
            <AvatarGroupCount>+36</AvatarGroupCount>
          </AvatarGroup>
          <span className="text-xs text-muted-foreground">40 participants</span>
        </div>

        <Button
          className="w-full"
          onClick={() => toast.success("Joining Monthly Evaluation room...")}
        >
          Join meeting
        </Button>
      </CardContent>
    </Card>
  );
}

function heatCellBackground(opacityPct: number) {
  return opacityPct === 100
    ? "var(--chart-primary)"
    : `color-mix(in oklab, var(--chart-primary) ${opacityPct}%, transparent)`;
}

export function AttendanceReportCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Attendance Report</CardTitle>
        <CardAction>
          <HrCardOptionsMenu label="Attendance Report" />
        </CardAction>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="mb-4 space-y-0.5">
          <div className="font-display text-2xl tabular-nums">78%</div>
          <p className="text-xs">
            <span className="font-medium text-emerald-600 dark:text-emerald-400">
              +3.42%
            </span>{" "}
            <span className="text-muted-foreground">on-time arrival rate</span>
          </p>
        </div>

        <div className="space-y-1.5">
          {HR_HEATMAP_ROWS.map((row) => (
            <div key={row.hour} className="flex items-center gap-1.5">
              <span className="w-11 shrink-0 text-xs text-muted-foreground tabular-nums">
                {row.hour}
              </span>
              {row.opacities.map((pct, colIdx) => (
                <span
                  key={`${row.hour}-${HR_HEATMAP_DAYS[colIdx]}`}
                  className="h-9 grow rounded-md"
                  style={{ backgroundColor: heatCellBackground(pct) }}
                  title={`${HR_HEATMAP_DAYS[colIdx]} ${row.hour}`}
                />
              ))}
            </div>
          ))}
          <div className="flex items-center gap-1.5 pt-1">
            <span className="w-11 shrink-0" />
            {HR_HEATMAP_DAYS.map((day) => (
              <span
                key={day}
                className="grow text-center text-xs text-muted-foreground"
              >
                {day}
              </span>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function UpcomingTimeOffCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Time Off</CardTitle>
        <CardAction>
          <HrCardOptionsMenu label="Upcoming Time Off" />
        </CardAction>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="divide-y">
          {HR_UPCOMING_TIME_OFF.map((item) => (
            <li
              key={item.name}
              className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0"
            >
              <Avatar>
                <AvatarFallback className="text-xs">
                  {item.initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  {item.reason} · {item.dates}
                </p>
              </div>
              <span className="text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                {item.duration}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
