"use client";

import { FolderUp } from "lucide-react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import { EXERCISE_MINUTES_DATA } from "@/data/default-dashboard";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const chartConfig = {
  today: {
    label: "This week",
    color: "var(--chart-primary)",
  },
  average: {
    label: "Average",
    color: "var(--chart-secondary)",
  },
} satisfies ChartConfig;

export function ExerciseMinutesCard() {
  const handleExportCsv = () => {
    const header = "Day,This Week (min),Average (min)\n";
    const rows = EXERCISE_MINUTES_DATA.map(
      (d) => `${d.day},${d.today},${d.average}`
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "exercise-minutes.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast.success("Exercise minutes exported to Excel (CSV).");
  };

  return (
    <Card className="h-full min-w-0 lg:col-span-2">
      <CardHeader>
        <CardTitle>Exercise Minutes</CardTitle>
        <CardDescription>
          Your exercise minutes are ahead of where you normally are.
        </CardDescription>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button type="button" variant="outline" />}
            >
              <FolderUp />
              <span className="hidden lg:inline">Export</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={handleExportCsv}>
                  Excel
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => toast.success("Prepared Exercise Minutes PDF export.")}
                >
                  PDF
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <div className="space-y-0.5">
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: "var(--chart-primary)" }}
              />
              This week
            </p>
            <p className="font-display text-xl tabular-nums">
              2,429
              <span className="ms-1 text-xs font-normal text-muted-foreground">
                min
              </span>
            </p>
          </div>

          <div className="space-y-0.5">
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: "var(--chart-secondary)" }}
              />
              Average
            </p>
            <p className="font-display text-xl tabular-nums">
              1,955
              <span className="ms-1 text-xs font-normal text-muted-foreground">
                min
              </span>
            </p>
          </div>
        </div>

        <ChartContainer
          config={chartConfig}
          className="aspect-auto min-h-48 w-full flex-1"
        >
          <LineChart
            accessibilityLayer
            data={EXERCISE_MINUTES_DATA}
            margin={{ top: 8, right: 8, left: 4 }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={36}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Line
              type="monotone"
              dataKey="today"
              stroke="var(--color-today)"
              strokeWidth={1.5}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="average"
              stroke="var(--color-average)"
              strokeWidth={1.5}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
