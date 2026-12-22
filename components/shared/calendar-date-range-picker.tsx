"use client";

import * as React from "react";
import {
  endOfDay,
  endOfMonth,
  format,
  startOfDay,
  startOfMonth,
  startOfWeek,
  startOfYear,
  subDays,
  subMonths,
} from "date-fns";
import { CalendarIcon } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ANCHOR_DATE = new Date(2026, 11, 13);

const DATE_PRESETS = [
  { label: "Today", value: "today" },
  { label: "Yesterday", value: "yesterday" },
  { label: "This Week", value: "thisWeek" },
  { label: "Last 7 Days", value: "last7Days" },
  { label: "Last 28 Days", value: "last28Days" },
  { label: "This Month", value: "thisMonth" },
  { label: "Last Month", value: "lastMonth" },
  { label: "This Year", value: "thisYear" },
] as const;

type PresetValue = (typeof DATE_PRESETS)[number]["value"];

export function CalendarDateRangePicker({
  className,
}: {
  className?: string;
}) {
  const isMobile = useIsMobile();
  const [date, setDate] = React.useState<DateRange | undefined>(() => ({
    from: startOfDay(subDays(ANCHOR_DATE, 27)),
    to: endOfDay(ANCHOR_DATE),
  }));
  const [open, setOpen] = React.useState(false);
  const [activePreset, setActivePreset] = React.useState<PresetValue>("last28Days");
  const [currentMonth, setCurrentMonth] = React.useState<Date>(ANCHOR_DATE);

  const applyRange = (from: Date, to: Date) => {
    setDate({ from, to });
    setCurrentMonth(from);
  };

  const handlePreset = (value: PresetValue) => {
    setActivePreset(value);
    const today = ANCHOR_DATE;
    switch (value) {
      case "today":
        applyRange(startOfDay(today), endOfDay(today));
        break;
      case "yesterday": {
        const y = subDays(today, 1);
        applyRange(startOfDay(y), endOfDay(y));
        break;
      }
      case "thisWeek":
        applyRange(startOfDay(startOfWeek(today)), endOfDay(today));
        break;
      case "last7Days":
        applyRange(startOfDay(subDays(today, 6)), endOfDay(today));
        break;
      case "last28Days":
        applyRange(startOfDay(subDays(today, 27)), endOfDay(today));
        break;
      case "thisMonth":
        applyRange(startOfMonth(today), endOfDay(today));
        break;
      case "lastMonth": {
        const prev = subMonths(today, 1);
        applyRange(startOfMonth(prev), endOfMonth(prev));
        break;
      }
      case "thisYear":
        applyRange(startOfDay(startOfYear(today)), endOfDay(today));
        break;
    }
  };

  const formattedLabel = date?.from
    ? date.to
      ? `${format(date.from, "dd MMM yyyy")} - ${format(date.to, "dd MMM yyyy")}`
      : format(date.from, "dd MMM yyyy")
    : "Select date range";

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              id="date"
              type="button"
              variant="outline"
              className={cn(
                "justify-start text-left font-normal",
                !date && "text-muted-foreground"
              )}
              aria-label={formattedLabel}
            />
          }
        >
          <CalendarIcon />
          {!isMobile && <span>{formattedLabel}</span>}
        </PopoverTrigger>
        <PopoverContent className="w-auto p-3" align="end">
          <div className="flex flex-col lg:flex-row">
            <div className="me-0 lg:me-4">
              <div className="hidden w-28 flex-col gap-0.5 lg:flex">
                {DATE_PRESETS.map((preset) => (
                  <Button
                    key={preset.value}
                    type="button"
                    variant={activePreset === preset.value ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => handlePreset(preset.value)}
                    className={cn(
                      "w-full justify-start rounded-md font-normal",
                      activePreset !== preset.value && "text-muted-foreground"
                    )}
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>
              <div className="mb-4 block lg:hidden">
                <Select
                  items={DATE_PRESETS.map((p) => ({
                    value: p.value,
                    label: p.label,
                  }))}
                  value={activePreset}
                  onValueChange={(val) => {
                    if (val) handlePreset(val as PresetValue);
                  }}
                >
                  <SelectTrigger
                    className="flex w-full"
                    size="sm"
                    aria-label="Select a range"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    <SelectGroup>
                      {DATE_PRESETS.map((preset) => (
                        <SelectItem key={preset.value} value={preset.value}>
                          {preset.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Calendar
              className="border-s-0 py-0! ps-0! pe-0! lg:border-s lg:ps-4!"
              mode="range"
              month={currentMonth}
              selected={date}
              onSelect={(range) => {
                setDate(range);
                if (range?.from) setCurrentMonth(range.from);
              }}
              onMonthChange={setCurrentMonth}
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
