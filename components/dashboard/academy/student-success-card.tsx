import Link from "next/link";
import { ArrowUp, ChevronRight } from "lucide-react";
import { STUDENT_SUCCESS_ROWS } from "@/data/academy";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function StudentSuccessCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Student Success Rate</CardTitle>
        <CardDescription>Overall pass rate this term</CardDescription>
        <CardAction>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/dashboard/apps/courses" />}
          >
            Details <ChevronRight />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl tabular-nums">88%</span>
            <span className="inline-flex items-center gap-0.5 text-xs font-medium text-emerald-600 tabular-nums dark:text-emerald-400">
              <ArrowUp className="size-3" />
              3% vs last term
            </span>
          </div>
          <Progress value={88} trackClassName="h-1.5 bg-muted" />
        </div>

        <dl className="divide-y">
          {STUDENT_SUCCESS_ROWS.map((row) => (
            <div
              key={row.label}
              className="flex items-center gap-2 py-3.5 text-sm last:pb-0"
            >
              <dt className="flex-1 text-muted-foreground">{row.label}</dt>
              {row.ratio && (
                <span className="text-xs text-muted-foreground tabular-nums">
                  {row.ratio}
                </span>
              )}
              <dd className="w-14 text-end font-medium tabular-nums">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
