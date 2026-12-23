import Link from "next/link";
import { Award, BookOpen, ChevronRight, Clock, Flame } from "lucide-react";
import { ACADEMY_WELCOME_STATS, CONTINUE_COURSES } from "@/data/academy";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const STAT_ICONS = {
  in_progress: BookOpen,
  this_month: Clock,
  certificates: Award,
  day_streak: Flame,
} as const;

export function AcademyWelcomeCard() {
  return (
    <Card className="h-full">
      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="flex flex-1 gap-6">
          <div className="flex flex-1 flex-col gap-5">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl">Welcome back, Toby</h2>
              <p className="text-sm text-muted-foreground">
                What do you want to learn today? Pick up where you left off or
                explore something new.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
              {ACADEMY_WELCOME_STATS.map((stat) => {
                const Icon = STAT_ICONS[stat.id];
                return (
                  <div key={stat.id} className="space-y-0.5">
                    <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Icon className="size-3.5" />
                      {stat.label}
                    </dt>
                    <dd className="font-display text-lg tabular-nums">
                      {stat.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
          <figure className="hidden w-40 shrink-0 self-center lg:block">
            <img
              width={160}
              height={120}
              src="/academy-dashboard-light.svg"
              className="block w-full dark:hidden"
              alt="Student standing on a stack of books"
            />
            <img
              width={160}
              height={120}
              src="/academy-dashboard-dark.svg"
              className="hidden w-full dark:block"
              alt="Student standing on a stack of books"
            />
          </figure>
        </div>

        <ul className="divide-y rounded-lg border">
          {CONTINUE_COURSES.map((course) => (
            <li
              key={course.id}
              className="flex items-center gap-3 px-3 py-2.5"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted">
                <img
                  src={course.image}
                  alt={course.title}
                  className="size-5"
                />
              </span>
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-sm font-medium">{course.title}</p>
                  <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                    {course.subtitle} · {course.progress}%
                  </span>
                </div>
                <Progress
                  value={course.progress}
                  trackClassName="h-1.5 bg-muted"
                />
              </div>
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href="/dashboard/apps/courses/course-detail" />}
              >
                Resume <ChevronRight />
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
