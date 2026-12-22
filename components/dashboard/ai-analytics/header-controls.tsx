"use client";

import * as React from "react";
import { format } from "date-fns";
import type { DateRange } from "react-day-picker";
import {
  CalendarClockIcon,
  CalendarIcon,
  ChevronDownIcon,
  DownloadIcon,
  FileSpreadsheetIcon,
  FileTextIcon,
  MailIcon,
  TableIcon,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function HeaderFilters() {
  const [period, setPeriod] = React.useState("24h");
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>();
  const [open, setOpen] = React.useState(false);

  const hasCustomRange = Boolean(dateRange?.from);
  const rangeLabel = dateRange?.from
    ? dateRange.to
      ? `${format(dateRange.from, "dd MMM yyyy")} - ${format(dateRange.to, "dd MMM yyyy")}`
      : format(dateRange.from, "dd MMM yyyy")
    : "Select custom range";

  return (
    <TooltipProvider>
      <div className="flex items-center gap-2">
        <Tabs
          value={period}
          onValueChange={(value) => {
            setPeriod(value);
            setDateRange(undefined);
          }}
        >
          <TabsList>
            <TabsTrigger value="24h">Last 24 hours</TabsTrigger>
            <TabsTrigger value="7d">Last 7 days</TabsTrigger>
            <TabsTrigger value="30d">Last 30 days</TabsTrigger>
          </TabsList>
        </Tabs>

        <Popover open={open} onOpenChange={setOpen}>
          <Tooltip>
            <TooltipTrigger
              render={(tooltipProps) => (
                <PopoverTrigger
                  render={(popoverProps) => (
                    <Button
                      {...tooltipProps}
                      {...popoverProps}
                      variant="outline"
                      size="icon"
                      className="relative"
                      aria-label={rangeLabel}
                    >
                      <CalendarIcon />
                      {hasCustomRange && (
                        <span className="ring-background absolute -top-0.5 -end-0.5 size-2.5 rounded-full bg-green-500 ring-2" />
                      )}
                    </Button>
                  )}
                />
              )}
            />
            <TooltipContent>{rangeLabel}</TooltipContent>
          </Tooltip>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="range"
              selected={dateRange}
              defaultMonth={new Date(2026, 11, 1)}
              onSelect={(range) => {
                setDateRange(range);
                if (range?.from) {
                  setPeriod("");
                }
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
    </TooltipProvider>
  );
}

export function DownloadReportButton() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button>
            <DownloadIcon />
            <span className="hidden sm:inline">Export Report</span>
            <ChevronDownIcon />
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Export report</DropdownMenuLabel>
        <DropdownMenuItem
          onClick={() => toast.success("Exported AI analytics PDF report")}
        >
          <FileTextIcon /> PDF report
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => toast.success("Exported AI analytics Excel workbook")}
        >
          <FileSpreadsheetIcon /> Excel workbook
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => toast.success("Exported AI analytics CSV")}
        >
          <TableIcon /> CSV export
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => toast.success("Report link prepared for email")}
        >
          <MailIcon /> Email report
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => toast.success("Weekly AI report scheduled")}
        >
          <CalendarClockIcon /> Schedule weekly report
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
