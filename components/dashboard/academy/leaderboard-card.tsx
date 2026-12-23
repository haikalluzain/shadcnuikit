"use client";

import { ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { LEADERBOARD_STUDENTS } from "@/data/academy";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const RANK_STYLES: Record<number, string> = {
  1: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400",
  2: "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
  3: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400",
};

export function LeaderboardCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Leaderboard</CardTitle>
        <CardDescription>Top students this month</CardDescription>
        <CardAction>
          <Button
            variant="outline"
            onClick={() => toast.info("Showing full student leaderboard.")}
          >
            View all <ChevronRight />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="divide-y">
          {LEADERBOARD_STUDENTS.map((student) => (
            <li
              key={student.rank}
              className="flex items-center gap-3 py-2 first:pt-0 last:pb-0"
            >
              <span
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums",
                  RANK_STYLES[student.rank] ??
                    "bg-muted text-muted-foreground"
                )}
              >
                {student.rank}
              </span>
              <Avatar className="size-7">
                {student.avatar && (
                  <AvatarImage src={student.avatar} alt={student.name} />
                )}
                <AvatarFallback>{student.initials}</AvatarFallback>
              </Avatar>
              <span className="flex-1 truncate text-sm font-medium">
                {student.name}
              </span>
              <span className="text-sm tabular-nums">
                {student.points.toLocaleString("en-US")}{" "}
                <span className="text-xs text-muted-foreground">pts</span>
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
