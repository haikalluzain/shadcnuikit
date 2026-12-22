"use client";

import { Info } from "lucide-react";
import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts";
import { PM_ACHIEVEMENTS } from "@/data/projects";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function AchievementByYearCard() {
  return (
    <Card className="xl:col-span-1">
      <CardHeader>
        <CardTitle className="flex items-center gap-1.5">
          Achievement by Year
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger
                render={
                  <button
                    type="button"
                    aria-label="Achievement details"
                    className="text-muted-foreground hover:text-foreground"
                  />
                }
              >
                <Info className="size-3.5" />
              </TooltipTrigger>
              <TooltipContent>
                You completed more projects per day on average this year than
                last year.
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between gap-4">
        {PM_ACHIEVEMENTS.map((item) => (
          <div key={item.year} className="grid auto-rows-min gap-2">
            <div className="flex items-baseline gap-1 text-2xl leading-none font-semibold tabular-nums">
              {item.projects}
              <span className="text-xs font-normal text-muted-foreground">
                projects
              </span>
            </div>
            <ChartContainer
              config={{
                steps: {
                  label: "Projects",
                  color: item.chartVar,
                },
              }}
              className="aspect-auto h-[32px] w-full"
            >
              <BarChart
                accessibilityLayer
                layout="vertical"
                margin={{ left: 0, top: 0, right: 0, bottom: 0 }}
                data={[{ date: item.year, steps: item.projects }]}
              >
                <Bar
                  dataKey="steps"
                  fill="var(--color-steps)"
                  radius={4}
                  barSize={32}
                >
                  <LabelList
                    position="insideLeft"
                    dataKey="date"
                    offset={8}
                    fontSize={12}
                    fill="var(--primary-foreground)"
                  />
                </Bar>
                <YAxis dataKey="date" type="category" tickCount={1} hide />
                <XAxis dataKey="steps" type="number" domain={[0, 57]} hide />
              </BarChart>
            </ChartContainer>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
