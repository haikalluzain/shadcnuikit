import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { HrCardOptionsMenu } from "@/components/dashboard/hr/card-options-menu";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const MIX_SEGMENTS = [
  { label: "On time", pct: 75, color: "var(--chart-primary)" },
  {
    label: "Day off",
    pct: 15,
    color: "color-mix(in oklab, var(--chart-primary) 45%, transparent)",
  },
  {
    label: "Sick leave",
    pct: 10,
    color: "color-mix(in oklab, var(--chart-primary) 20%, transparent)",
  },
];

const USED_DEVICES = [
  { label: "Macbook", count: 80, color: "var(--chart-primary)" },
  {
    label: "Keyboard",
    count: 13,
    color: "color-mix(in oklab, var(--chart-primary) 45%, transparent)",
  },
  {
    label: "Headphones",
    count: 7,
    color: "color-mix(in oklab, var(--chart-primary) 20%, transparent)",
  },
];

export function HrSummaryRow() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle>Total Employees</CardTitle>
          <CardAction>
            <HrCardOptionsMenu label="Total Employees" />
          </CardAction>
        </CardHeader>
        <CardContent className="flex-1 space-y-3">
          <div className="flex items-center justify-between rounded-lg bg-green-500/10 p-3 text-green-800 dark:text-green-300">
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl text-foreground">948</span>
              <span className="flex items-center gap-0.5 rounded-md bg-green-500/15 px-1.5 py-0.5 text-xs font-medium text-green-700 dark:text-green-400">
                <ArrowUpRight className="size-3" />
                50
              </span>
            </div>
            <span className="text-sm font-medium">Fulltime Employee</span>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-amber-500/10 p-3 text-amber-800 dark:text-amber-300">
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl text-foreground">250</span>
              <span className="flex items-center gap-0.5 rounded-md bg-amber-500/15 px-1.5 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                <ArrowDownRight className="size-3" />
                10
              </span>
            </div>
            <span className="text-sm font-medium">Freelance Employee</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Attendance Mix</CardTitle>
          <CardAction>
            <HrCardOptionsMenu label="Attendance Mix" />
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col justify-between gap-4">
          <div className="space-y-0.5">
            <p className="font-display text-2xl tabular-nums">90.3%</p>
            <p className="text-xs text-muted-foreground">
              <span className="font-medium text-emerald-600 dark:text-emerald-400">
                +20%
              </span>{" "}
              since last month
            </p>
          </div>
          <div className="space-y-3">
            <div className="flex h-2 gap-1">
              {MIX_SEGMENTS.map((seg) => (
                <span
                  key={seg.label}
                  className="rounded-full"
                  style={{
                    width: `${seg.pct}%`,
                    backgroundColor: seg.color,
                  }}
                />
              ))}
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              {MIX_SEGMENTS.map((seg) => (
                <span key={seg.label} className="flex items-center gap-1.5 text-xs">
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: seg.color }}
                  />
                  <span className="text-muted-foreground">{seg.label}</span>
                  <span className="font-medium tabular-nums">{seg.pct}%</span>
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-2 xl:col-span-1">
        <CardHeader>
          <CardTitle>Today Used Devices</CardTitle>
          <CardAction>
            <HrCardOptionsMenu label="Today Used Devices" />
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-1 items-center justify-between gap-6">
          <div className="relative shrink-0">
            <svg
              aria-hidden="true"
              className="w-36"
              viewBox="0 0 200 110"
            >
              <path
                d="M 20 99.99999999999999 A 80 80 0 0 1 152.69515680949445 39.80680728834207"
                fill="none"
                stroke="var(--chart-primary)"
                strokeLinecap="round"
                strokeWidth="12"
              />
              <path
                d="M 160.55960445214055 47.72635168079158 A 80 80 0 0 1 175.42063633887972 73.32177640399465"
                fill="none"
                stroke="color-mix(in oklab, var(--chart-primary) 45%, transparent)"
                strokeLinecap="round"
                strokeWidth="12"
              />
              <path
                d="M 178.39953899652477 84.07793087779129 A 80 80 0 0 1 180 100.00000000000003"
                fill="none"
                stroke="color-mix(in oklab, var(--chart-primary) 20%, transparent)"
                strokeLinecap="round"
                strokeWidth="12"
              />
            </svg>
            <div className="absolute inset-x-0 bottom-0 text-center">
              <div className="font-display text-xl tabular-nums">100</div>
              <div className="text-xs text-muted-foreground">overall</div>
            </div>
          </div>

          <ul className="grow space-y-2.5">
            {USED_DEVICES.map((device) => (
              <li key={device.label} className="flex items-center gap-2 text-sm">
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: device.color }}
                />
                <span className="text-muted-foreground">{device.label}</span>
                <span className="ms-auto font-medium tabular-nums">
                  {device.count}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
