"use client";

import { ArrowRightIcon, InfoIcon } from "lucide-react";
import { Label, Pie, PieChart } from "recharts";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { COST_BREAKDOWN } from "@/data/ai-analytics";

const chartConfig = {
  gpt4: {
    label: "GPT-4",
    color: "var(--chart-primary)",
  },
  claude: {
    label: "Claude 3 Opus",
    color: "color-mix(in oklab, var(--chart-primary) 60%, transparent)",
  },
  gemini: {
    label: "Gemini 1.5 Pro",
    color: "color-mix(in oklab, var(--chart-primary) 35%, transparent)",
  },
  other: {
    label: "Other/Unclassified",
    color: "color-mix(in oklab, var(--chart-primary) 15%, transparent)",
  },
} satisfies ChartConfig;

const TOTAL_COST = COST_BREAKDOWN.reduce((sum, item) => sum + item.cost, 0);

export function CostBreakdownCard() {
  return (
    <TooltipProvider>
      <Card className="flex h-full flex-col">
        <CardHeader>
          <CardTitle className="flex items-center gap-1.5">
            Cost Breakdown
            <Tooltip>
              <TooltipTrigger
                render={
                  <span
                    className="inline-flex cursor-help items-center"
                    aria-label="Estimated cost per model, last 28 days"
                  />
                }
              >
                <InfoIcon className="text-muted-foreground size-3.5" />
              </TooltipTrigger>
              <TooltipContent>
                Estimated cost per model, last 28 days
              </TooltipContent>
            </Tooltip>
          </CardTitle>
          <CardDescription>Share of total cost</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col">
          <div className="flex flex-1 flex-col items-center gap-2 @sm/card:flex-row @sm/card:gap-4">
            <ChartContainer
              config={chartConfig}
              className="aspect-square w-full max-w-[200px]"
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                  data={COST_BREAKDOWN}
                  dataKey="cost"
                  nameKey="model"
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
                              y={viewBox.cy}
                              className="fill-foreground font-display text-xl"
                            >
                              ${TOTAL_COST.toFixed(2)}
                            </tspan>
                            <tspan
                              x={viewBox.cx}
                              y={(viewBox.cy ?? 0) + 22}
                              className="fill-muted-foreground"
                            >
                              Total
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
            <div className="w-full space-y-4 @sm/card:w-auto @sm/card:min-w-40">
              {COST_BREAKDOWN.map((item) => (
                <div key={item.model} className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <p className="text-muted-foreground ms-4 tabular-nums">
                    ${item.cost.toFixed(2)} (
                    {((item.cost / TOTAL_COST) * 100).toFixed(1)}%)
                  </p>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-center">
          <Button
            variant="link"
            size="sm"
            className="text-foreground"
            onClick={() => toast.info("Detailed model billing breakdown opened")}
          >
            View full breakdown <ArrowRightIcon />
          </Button>
        </CardFooter>
      </Card>
    </TooltipProvider>
  );
}
