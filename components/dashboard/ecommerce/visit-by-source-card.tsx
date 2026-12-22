"use client";

import { Label, Pie, PieChart } from "recharts";
import { ECOMMERCE_VISIT_SOURCES, type VisitSourceKey } from "@/data/ecommerce";
import {
  Card,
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

const chartConfig = {
  visitors: { label: "Visitors" },
  direct: { label: "Direct", color: "oklch(0.696 0.17 162.48)" },
  social: { label: "Social", color: "oklch(0.623 0.214 259.815)" },
  email: { label: "Email", color: "oklch(0.769 0.188 70.08)" },
  referrals: { label: "Referrals", color: "oklch(0.606 0.25 292.717)" },
  other: { label: "Other", color: "oklch(0.87 0 0)" },
} satisfies ChartConfig;

const TOTAL_VISITORS = ECOMMERCE_VISIT_SOURCES.reduce(
  (sum, item) => sum + item.visitors,
  0
);

export function EcommerceVisitBySourceCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Store Visits by Source</CardTitle>
        <CardDescription>Where your visitors come from</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col justify-center gap-6">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-44"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={ECOMMERCE_VISIT_SOURCES}
              dataKey="visitors"
              nameKey="source"
              innerRadius={62}
              outerRadius={80}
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
                          Visitors
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 12}
                          className="fill-foreground font-display text-lg"
                        >
                          {TOTAL_VISITORS.toLocaleString("en-US")}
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
          {ECOMMERCE_VISIT_SOURCES.map((item) => {
            const cfg = chartConfig[item.source as VisitSourceKey];
            return (
              <li
                key={item.source}
                className="flex items-center gap-2 text-sm"
              >
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: cfg.color }}
                />
                <span>{cfg.label}</span>
                <span className="ms-auto font-medium tabular-nums">
                  {item.visitors}
                </span>
                <span className="w-12 text-right text-xs text-muted-foreground tabular-nums">
                  {((item.visitors / TOTAL_VISITORS) * 100).toFixed(1)}%
                </span>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
