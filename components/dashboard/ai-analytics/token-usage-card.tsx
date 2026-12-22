"use client";

import { ArrowRightIcon, ArrowUpRightIcon, InfoIcon } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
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
import { DAILY_TOKEN_USAGE } from "@/data/ai-analytics";

const chartConfig = {
  tokens: {
    label: "Tokens",
    color: "var(--chart-primary)",
  },
} satisfies ChartConfig;

export function TokenUsageCard() {
  return (
    <TooltipProvider>
      <Card className="flex h-full flex-col">
        <CardHeader>
          <CardTitle className="flex items-center gap-1.5">
            Token Usage
            <Tooltip>
              <TooltipTrigger
                render={
                  <span
                    className="inline-flex cursor-help items-center"
                    aria-label="Total tokens over time"
                  />
                }
              >
                <InfoIcon className="text-muted-foreground size-3.5" />
              </TooltipTrigger>
              <TooltipContent>Total tokens over time</TooltipContent>
            </Tooltip>
          </CardTitle>
          <CardDescription>Total tokens over time</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-3">
          <div className="space-y-1">
            <div className="font-display text-2xl tabular-nums">339,170</div>
            <p className="flex items-center gap-1 text-sm">
              <span className="flex items-center gap-0.5 font-medium text-green-600">
                <ArrowUpRightIcon className="size-3.5" />
                8.3%
              </span>
              <span className="text-muted-foreground">vs last month</span>
            </p>
          </div>
          <ChartContainer
            config={chartConfig}
            className="aspect-auto min-h-[180px] w-full flex-1"
          >
            <BarChart accessibilityLayer data={DAILY_TOKEN_USAGE}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                ticks={["Aug 1", "Aug 6", "Aug 11", "Aug 16", "Aug 21"]}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                width={36}
                domain={[0, 30_000]}
                ticks={[0, 10_000, 20_000, 30_000]}
                tickFormatter={(value: number) =>
                  value === 0 ? "0" : `${value / 1_000}K`
                }
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    formatter={(value) => (
                      <span className="font-medium tabular-nums">
                        {Number(value).toLocaleString("en-US")} tokens
                      </span>
                    )}
                  />
                }
              />
              <Bar
                dataKey="tokens"
                fill="var(--chart-primary)"
                radius={3}
                barSize={7}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
        <CardFooter className="justify-center">
          <Button
            variant="link"
            size="sm"
            className="text-foreground"
            onClick={() => toast.info("Opened daily token usage table")}
          >
            View data table <ArrowRightIcon />
          </Button>
        </CardFooter>
      </Card>
    </TooltipProvider>
  );
}
