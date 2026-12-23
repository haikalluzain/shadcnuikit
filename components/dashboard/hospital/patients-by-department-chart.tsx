"use client";

import { Label, Pie, PieChart } from "recharts";
import { PATIENTS_BY_DEPARTMENT } from "@/data/hospital";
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

const chartData = PATIENTS_BY_DEPARTMENT.map((item) => ({
  ...item,
  fill: `var(--color-${item.department})`,
}));

const totalPatients = chartData.reduce((sum, item) => sum + item.patients, 0);

const chartConfig = {
  patients: {
    label: "Patients",
  },
  cardiology: {
    label: "Cardiology",
    color: "var(--primary)",
  },
  neurology: {
    label: "Neurology",
    color: "color-mix(in oklab, var(--primary) 65%, transparent)",
  },
  oncology: {
    label: "Oncology",
    color: "color-mix(in oklab, var(--primary) 40%, transparent)",
  },
  pediatrics: {
    label: "Pediatrics",
    color: "color-mix(in oklab, var(--primary) 20%, transparent)",
  },
} satisfies ChartConfig;

export function PatientsByDepartmentChart() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Patients by Department</CardTitle>
        <CardDescription>Share of patients this month</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square w-full max-w-52"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel indicator="dot" />}
            />
            <Pie
              data={chartData}
              dataKey="patients"
              nameKey="department"
              innerRadius="72%"
              outerRadius="100%"
              paddingAngle={2}
              cornerRadius={4}
              stroke="none"
            >
              <Label
                content={({ viewBox }) => {
                  if (!viewBox || !("cx" in viewBox)) return null;
                  const cy = viewBox.cy ?? 0;
                  return (
                    <text
                      x={viewBox.cx}
                      y={cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      <tspan
                        x={viewBox.cx}
                        y={cy - 6}
                        className="fill-foreground text-xl font-semibold"
                      >
                        {totalPatients.toLocaleString("en-US")}
                      </tspan>
                      <tspan
                        x={viewBox.cx}
                        y={cy + 14}
                        className="fill-muted-foreground text-xs"
                      >
                        patients
                      </tspan>
                    </text>
                  );
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

        <ul className="divide-y">
          {chartData.map((item) => (
            <li
              key={item.department}
              className="flex items-center gap-2 py-2.5 text-sm last:pb-0"
            >
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: chartConfig[item.department].color }}
              />
              <span className="flex-1">
                {chartConfig[item.department].label}
              </span>
              <span className="text-muted-foreground text-xs tabular-nums">
                {Math.round((item.patients / totalPatients) * 100)}%
              </span>
              <span className="w-10 text-end font-medium tabular-nums">
                {item.patients}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
