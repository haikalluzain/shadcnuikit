import Link from "next/link";
import { LEARNING_PATHS } from "@/data/academy";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function LearningPathCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Learning Path</CardTitle>
        <CardDescription>{LEARNING_PATHS.length} active paths</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="divide-y">
          {LEARNING_PATHS.map((path) => (
            <li key={path.id}>
              <Link
                href="/dashboard/apps/courses"
                className="-mx-2 block space-y-2.5 rounded-md px-2 py-2.5 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-sm font-medium">
                    {path.title}
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {path.completedModules}/{path.totalModules} modules ·{" "}
                    {path.percentage}%
                  </span>
                </div>
                <Progress
                  value={path.percentage}
                  trackClassName="h-1.5 bg-muted"
                />
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
