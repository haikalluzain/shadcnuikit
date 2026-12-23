import { PROGRESS_BREAKDOWN } from "@/data/academy";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ProgressStatisticsCard() {
  const totalCourses = PROGRESS_BREAKDOWN.reduce(
    (sum, item) => sum + item.count,
    0
  );

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Progress Statistics</CardTitle>
        <CardDescription>Course status across all students</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="space-y-0.5">
          <p className="font-display text-3xl tabular-nums">72.5%</p>
          <p className="text-xs text-muted-foreground">
            Average completion across all courses
          </p>
        </div>

        <div className="flex h-2 w-full gap-1">
          {PROGRESS_BREAKDOWN.map((item) => (
            <div
              key={item.key}
              className="h-full rounded-full"
              style={{
                width: `${item.percentage}%`,
                backgroundColor: item.color,
              }}
            />
          ))}
        </div>

        <ul className="divide-y">
          {PROGRESS_BREAKDOWN.map((item) => (
            <li key={item.key} className="space-y-2 py-3.5 last:pb-0">
              <div className="flex items-center gap-2 text-sm">
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="flex-1">{item.label}</span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {item.count} courses
                </span>
                <span className="w-10 text-end font-medium tabular-nums">
                  {item.percentage}%
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>

        <p className="text-xs text-muted-foreground tabular-nums">
          {totalCourses} courses in total
        </p>
      </CardContent>
    </Card>
  );
}
