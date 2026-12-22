"use client";

import * as React from "react";
import { format, startOfYear, subDays } from "date-fns";
import { Calendar as CalendarIcon, Download } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { toast } from "sonner";
import {
  EXERCISE_MINUTES_DATA,
  PAYMENTS_DATA,
  REVENUE_DATA,
  SUBSCRIPTIONS_DATA,
} from "@/data/default-dashboard";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const DEFAULT_RANGE: DateRange = {
  from: new Date(2026, 10, 12),
  to: new Date(2026, 11, 9),
};

const ANCHOR_TODAY = new Date(2026, 11, 9);

const PRESETS: { label: string; getRange: () => DateRange }[] = [
  {
    label: "Last 7 days",
    getRange: () => ({ from: subDays(ANCHOR_TODAY, 6), to: ANCHOR_TODAY }),
  },
  {
    label: "Last 28 days",
    getRange: () => ({ from: subDays(ANCHOR_TODAY, 27), to: ANCHOR_TODAY }),
  },
  {
    label: "Last 90 days",
    getRange: () => ({ from: subDays(ANCHOR_TODAY, 89), to: ANCHOR_TODAY }),
  },
  {
    label: "This Year",
    getRange: () => ({ from: startOfYear(ANCHOR_TODAY), to: ANCHOR_TODAY }),
  },
];

export function DashboardHeader() {
  const [date, setDate] = React.useState<DateRange | undefined>(DEFAULT_RANGE);
  const [open, setOpen] = React.useState(false);

  const formattedLabel = React.useMemo(() => {
    if (!date?.from) return "Pick a date range";
    if (!date.to) return format(date.from, "dd MMM yyyy");
    return `${format(date.from, "dd MMM yyyy")} - ${format(date.to, "dd MMM yyyy")}`;
  }, [date]);

  const handleExport = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      dateRange: formattedLabel,
      subscriptions: SUBSCRIPTIONS_DATA,
      revenue: REVENUE_DATA,
      exerciseMinutes: EXERCISE_MINUTES_DATA,
      paymentsCount: PAYMENTS_DATA.length,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "dashboard-summary.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast.success("Dashboard summary exported.");
  };

  return (
    <div className="mb-4 flex items-center justify-between gap-2">
      <h1 className="font-display text-lg font-semibold tracking-tight">
        Dashboard
      </h1>

      <div className="flex items-center gap-2">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            render={
              <Button
                id="date"
                type="button"
                variant="outline"
                className="font-normal"
                aria-label={`Date range: ${formattedLabel}`}
              />
            }
          >
            <CalendarIcon />
            <span className="hidden sm:inline">{formattedLabel}</span>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-auto p-0">
            <div className="flex flex-col sm:flex-row">
              <div className="flex flex-col gap-1 border-b p-2.5 sm:w-36 sm:border-r sm:border-b-0">
                {PRESETS.map((preset) => (
                  <Button
                    key={preset.label}
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="justify-start font-normal"
                    onClick={() => {
                      setDate(preset.getRange());
                      setOpen(false);
                    }}
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>
              <Calendar
                mode="range"
                defaultMonth={date?.from ?? DEFAULT_RANGE.from}
                selected={date}
                onSelect={setDate}
                numberOfMonths={2}
              />
            </div>
          </PopoverContent>
        </Popover>

        <Button
          type="button"
          onClick={handleExport}
          aria-label="Export dashboard summary"
        >
          <Download />
          <span className="hidden sm:inline">Export</span>
        </Button>
      </div>
    </div>
  );
}
