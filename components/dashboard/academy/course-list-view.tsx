"use client";

import * as React from "react";
import Link from "next/link";
import { LayoutGrid, List } from "lucide-react";
import { cn } from "@/lib/utils";
import { MY_COURSES, type MyCourseStatus } from "@/data/academy";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const STATUS_META: Record<MyCourseStatus, { label: string; dot: string }> = {
  ongoing: { label: "In progress", dot: "bg-sky-500" },
  done: { label: "Completed", dot: "bg-emerald-500" },
  paused: { label: "Paused", dot: "bg-amber-500" },
};

const CATEGORIES = [
  "All Categories",
  ...Array.from(new Set(MY_COURSES.map((c) => c.category))),
];

const CATEGORY_OPTIONS = CATEGORIES.map((cat) => ({
  value: cat,
  label: cat,
}));

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

function getActionLabel(status: MyCourseStatus): string {
  if (status === "done") return "Review";
  if (status === "paused") return "Resume";
  return "Continue";
}

export function CourseListView() {
  const [category, setCategory] = React.useState<string>("All Categories");
  const [view, setView] = React.useState<"grid" | "list">("grid");

  const filtered = React.useMemo(
    () =>
      category === "All Categories"
        ? MY_COURSES
        : MY_COURSES.filter((c) => c.category === category),
    [category]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg font-semibold tracking-tight">My Courses</h1>
        <div className="flex items-center gap-2">
          <Select
            value={category}
            items={CATEGORY_OPTIONS}
            onValueChange={(value) => {
              if (value) setCategory(value);
            }}
          >
            <SelectTrigger className="w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end" alignItemWithTrigger={false}>
              <SelectGroup>
                {CATEGORY_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <div
            role="group"
            data-slot="button-group"
            className="group/button-group flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 [&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none"
          >
            <Button
              variant="outline"
              size="icon"
              aria-label="List view"
              aria-pressed={view === "list"}
              className={cn(view === "list" && "bg-muted")}
              onClick={() => setView("list")}
            >
              <List />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              className={cn(view === "grid" && "bg-muted")}
              onClick={() => setView("grid")}
            >
              <LayoutGrid />
            </Button>
          </div>
        </div>
      </div>

      {view === "list" ? (
        <Card className="py-0">
          <CardContent className="divide-y p-0">
            {filtered.map((course) => (
              <Link
                key={course.id}
                href="/dashboard/apps/courses/course-detail"
                className="flex flex-wrap items-center gap-4 px-(--card-spacing) py-3 transition-colors hover:bg-muted/30 sm:flex-nowrap"
              >
                <img
                  src={course.logo}
                  alt={course.title}
                  className={cn(
                    "size-8 shrink-0 object-contain",
                    course.title === "GitHub" && "dark:invert"
                  )}
                />
                <div className="min-w-0 flex-1 sm:w-56 sm:flex-none">
                  <p className="truncate text-sm font-medium">{course.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {course.category}
                  </p>
                </div>
                <span className="inline-flex w-28 shrink-0 items-center gap-1 text-xs font-medium">
                  <span
                    className={`size-1.5 rounded-full ${STATUS_META[course.status].dot}`}
                  />
                  {STATUS_META[course.status].label}
                </span>
                <div className="flex min-w-40 flex-1 items-center gap-3">
                  <Progress
                    value={course.progress}
                    trackClassName="h-1.5 bg-muted"
                    className="flex-1"
                  />
                  <span className="w-9 text-end text-xs font-medium tabular-nums">
                    {course.progress}%
                  </span>
                </div>
                <div className="hidden w-44 min-w-0 items-center gap-2 lg:flex">
                  <Avatar className="size-6">
                    {course.instructorAvatar && (
                      <AvatarImage
                        src={course.instructorAvatar}
                        alt={course.instructor}
                      />
                    )}
                    <AvatarFallback className="text-[10px]">
                      {getInitials(course.instructor)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="truncate text-sm">{course.instructor}</span>
                </div>
                <Button
                  variant={course.status === "done" ? "outline" : "default"}
                  className="w-24 shrink-0"
                  nativeButton={false}
                  render={<span />}
                >
                  {getActionLabel(course.status)}
                </Button>
              </Link>
            ))}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {filtered.map((course) => (
            <Link
              key={course.id}
              href="/dashboard/apps/courses/course-detail"
              className="group rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Card className="h-full gap-4 transition-colors group-hover:bg-muted/30">
                <CardHeader className="flex items-start justify-between">
                  <img
                    src={course.logo}
                    alt={course.title}
                    className={cn(
                      "size-10 object-contain",
                      course.title === "GitHub" && "dark:invert"
                    )}
                  />
                  <span className="inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium">
                    <span
                      className={`size-1.5 rounded-full ${STATUS_META[course.status].dot}`}
                    />
                    {STATUS_META[course.status].label}
                  </span>
                </CardHeader>
                <CardContent className="space-y-2">
                  <h2 className="text-sm font-semibold">{course.title}</h2>
                  <p className="text-xs font-medium text-muted-foreground">
                    {course.category}
                  </p>
                  <p className="line-clamp-3 text-sm text-muted-foreground">
                    {course.description}
                  </p>

                  <div className="mt-4 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium tabular-nums">
                        {course.progress}%
                      </span>
                    </div>
                    <Progress
                      value={course.progress}
                      trackClassName="h-1.5 bg-muted"
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t pt-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <Avatar className="size-7">
                        {course.instructorAvatar && (
                          <AvatarImage
                            src={course.instructorAvatar}
                            alt={course.instructor}
                          />
                        )}
                        <AvatarFallback className="text-[10px]">
                          {getInitials(course.instructor)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium">
                          {course.instructor}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Instructor
                        </div>
                      </div>
                    </div>
                    <Button
                      variant={course.status === "done" ? "outline" : "default"}
                      className="shrink-0"
                      nativeButton={false}
                      render={<span />}
                    >
                      {getActionLabel(course.status)}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
