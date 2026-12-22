import { HR_DEPARTMENT_PERFORMANCE } from "@/data/hr";
import { HrCardOptionsMenu } from "@/components/dashboard/hr/card-options-menu";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const TOTAL_SCORE = HR_DEPARTMENT_PERFORMANCE.reduce(
  (sum, item) => sum + item.value,
  0
);

function segmentColor(opacityPct: number) {
  return opacityPct === 100
    ? "var(--chart-primary)"
    : `color-mix(in oklab, var(--chart-primary) ${opacityPct}%, transparent)`;
}

export function DepartmentPerformanceCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Work Department Performance</CardTitle>
        <CardAction>
          <HrCardOptionsMenu label="Work Department Performance" />
        </CardAction>
      </CardHeader>
      <CardContent className="flex-1 space-y-6 p-0">
        <div className="p-4 pb-0">
          <div className="flex h-2 gap-1">
            {HR_DEPARTMENT_PERFORMANCE.map((dept) => (
              <span
                key={dept.name}
                className="rounded-full"
                style={{
                  width: `${(dept.value / TOTAL_SCORE) * 100}%`,
                  backgroundColor: segmentColor(dept.opacityPct),
                }}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-border sm:grid-cols-3">
          {HR_DEPARTMENT_PERFORMANCE.map((dept) => (
            <div key={dept.name} className="space-y-1 bg-card p-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: segmentColor(dept.opacityPct) }}
                />
                {dept.name}
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-xl tabular-nums">
                  {dept.value}
                </span>
                <span className="text-xs text-muted-foreground">
                  ({dept.growth})
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
