"use client";

import * as React from "react";
import { FolderUp } from "lucide-react";
import { Label, Pie, PieChart } from "recharts";
import { toast } from "sonner";
import { CRM_LEAD_SOURCES } from "@/data/crm";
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
  call: {
    label: "Call",
    color: "var(--chart-primary)",
  },
  social: {
    label: "Social",
    color: "color-mix(in oklab, var(--chart-primary) 65%, transparent)",
  },
  email: {
    label: "Email",
    color: "color-mix(in oklab, var(--chart-primary) 40%, transparent)",
  },
  others: {
    label: "Others",
    color: "color-mix(in oklab, var(--chart-primary) 18%, transparent)",
  },
} satisfies ChartConfig;

export function CrmLeadsBySourceCard() {
  const totalLeads = React.useMemo(
    () => CRM_LEAD_SOURCES.reduce((sum, item) => sum + item.leads, 0),
    []
  );

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Leads by Source</CardTitle>
        <CardDescription>Where new leads come from</CardDescription>
        <CardAction className="relative">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button type="button" variant="outline" />}
            >
              <FolderUp />
              <span className="hidden lg:inline">Export</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuItem
                  onClick={() => toast.success("Exported Leads by Source (Excel).")}
                >
                  Excel
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => toast.success("Exported Leads by Source (PDF).")}
                >
                  PDF
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between gap-5">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-40"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={CRM_LEAD_SOURCES}
              dataKey="leads"
              nameKey="source"
              innerRadius={56}
              outerRadius={72}
              paddingAngle={2}
              cornerRadius={3}
              strokeWidth={0}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) - 8}
                          className="fill-muted-foreground text-xs"
                        >
                          Leads
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 12}
                          className="fill-foreground font-display text-lg"
                        >
                          {totalLeads.toLocaleString("en-US")}
                        </tspan>
                      </text>
                    );
                  }
                  return null;
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

        <ul className="space-y-2.5">
          {CRM_LEAD_SOURCES.map((item) => {
            const cfg = chartConfig[item.source];
            return (
              <li key={item.source} className="flex items-center gap-2 text-sm">
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: cfg.color }}
                />
                <span>{cfg.label}</span>
                <span className="ms-auto font-medium tabular-nums">
                  {item.leads}
                </span>
                <span className="w-10 text-right text-xs text-muted-foreground tabular-nums">
                  {Math.round((item.leads / totalLeads) * 100)}%
                </span>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
