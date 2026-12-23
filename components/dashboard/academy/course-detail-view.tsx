"use client";

import * as React from "react";
import {
  Bookmark,
  ChartColumn,
  Check,
  ChevronDown,
  List,
  Play,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { COURSE_DETAIL_DATA, type CourseModuleItem } from "@/data/academy";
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
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

function StudyProgressCard({
  progress,
}: {
  progress: typeof COURSE_DETAIL_DATA.progress;
}) {
  const { percentage, points, message } = progress;
  const [barWidth, setBarWidth] = React.useState(0);

  React.useEffect(() => {
    const timer = setTimeout(() => setBarWidth(percentage), 100);
    return () => clearTimeout(timer);
  }, [percentage]);

  const ticks = [0, ...points.map((p) => p.value)];

  return (
    <Card className="border-transparent lg:border-border">
      <CardHeader>
        <CardTitle>Study progress</CardTitle>
        <CardDescription>{message}</CardDescription>
        <CardAction>
          <span className="font-display text-2xl tabular-nums">
            {percentage}%
          </span>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-1000 ease-out"
            style={{ width: `${barWidth}%` }}
          />
        </div>
        <div className="flex justify-between text-xs tabular-nums">
          {ticks.map((tick) => (
            <span
              key={tick}
              className={cn(
                percentage >= tick
                  ? "font-medium text-foreground"
                  : "text-muted-foreground"
              )}
            >
              {tick}%
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function CourseModulesCard({
  modules,
  activeId,
  onSelect,
}: {
  modules: CourseModuleItem[];
  activeId: number;
  onSelect: (mod: CourseModuleItem) => void;
}) {
  const completedCount = modules.filter((m) => m.status === "completed").length;

  return (
    <Card className="border-transparent max-lg:bg-transparent max-lg:ring-0 lg:border-border">
      <CardHeader>
        <CardTitle>Course modules</CardTitle>
        <CardAction>
          <span className="text-xs text-muted-foreground tabular-nums">
            {completedCount} of {modules.length} completed
          </span>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ol className="space-y-1">
          {modules.map((mod, idx) => {
            const isActive = mod.id === activeId;
            const isCompleted = mod.status === "completed";
            return (
              <li key={mod.id}>
                <button
                  type="button"
                  onClick={() => onSelect(mod)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-md px-2 py-2.5 text-left transition-colors",
                    isActive ? "bg-muted" : "hover:bg-muted/50"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-6 shrink-0 items-center justify-center rounded-full border text-xs tabular-nums",
                      isCompleted &&
                        "border-primary bg-primary text-primary-foreground",
                      !isCompleted &&
                        isActive &&
                        "border-primary text-primary"
                    )}
                  >
                    {isCompleted ? (
                      <Check className="size-3.5" />
                    ) : isActive ? (
                      <Play className="size-3 fill-current" />
                    ) : (
                      idx + 1
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        "truncate text-sm font-medium",
                        isCompleted && !isActive && "text-muted-foreground"
                      )}
                    >
                      {mod.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {isActive && !isCompleted
                        ? `In progress · ${mod.duration}`
                        : mod.duration}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </CardContent>
    </Card>
  );
}

export function CourseDetailView() {
  const [expanded, setExpanded] = React.useState(false);
  const [bookmarked, setBookmarked] = React.useState(false);
  const [activeModuleId, setActiveModuleId] = React.useState(5);

  const about = COURSE_DETAIL_DATA.about;
  const canToggle = about.length > 200;
  const displayedAbout =
    expanded || !canToggle ? about : `${about.slice(0, 200)}...`;

  const handleSelectModule = (mod: CourseModuleItem) => {
    setActiveModuleId(mod.id);
    toast.info(`Switched to module: ${mod.title}`);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold tracking-tight">
          {COURSE_DETAIL_DATA.title}
        </h1>
        <div className="flex gap-2 lg:hidden">
          <Drawer swipeDirection="down">
            <DrawerTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Study progress"
                />
              }
            >
              <ChartColumn />
            </DrawerTrigger>
            <DrawerContent>
              <DrawerTitle className="sr-only">Study progress</DrawerTitle>
              <StudyProgressCard progress={COURSE_DETAIL_DATA.progress} />
            </DrawerContent>
          </Drawer>

          <Drawer swipeDirection="down">
            <DrawerTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Course modules"
                />
              }
            >
              <List />
            </DrawerTrigger>
            <DrawerContent className="max-h-[80vh] overflow-y-auto">
              <DrawerTitle className="sr-only">Course modules</DrawerTitle>
              <CourseModulesCard
                modules={COURSE_DETAIL_DATA.modules}
                activeId={activeModuleId}
                onSelect={handleSelectModule}
              />
            </DrawerContent>
          </Drawer>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="relative aspect-video overflow-hidden rounded-xl">
            <video
              controls
              poster={COURSE_DETAIL_DATA.poster}
              preload="none"
              className="h-full w-full bg-black object-cover"
            >
              Your browser does not support the video tag.
            </video>
          </div>

          <Card>
            <CardContent>
              <div className="flex items-center gap-4">
                <Avatar className="size-10">
                  <AvatarImage
                    src={COURSE_DETAIL_DATA.mentor.avatar}
                    alt={COURSE_DETAIL_DATA.mentor.name}
                  />
                  <AvatarFallback>
                    {COURSE_DETAIL_DATA.mentor.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-sm font-medium">
                    {COURSE_DETAIL_DATA.mentor.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {COURSE_DETAIL_DATA.mentor.role}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Share course"
                    onClick={() =>
                      toast.success("Course link copied to clipboard.")
                    }
                  >
                    <Share2 />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Bookmark course"
                    onClick={() => {
                      setBookmarked((prev) => {
                        const next = !prev;
                        toast.success(
                          next
                            ? "Course saved to bookmarks."
                            : "Removed course from bookmarks."
                        );
                        return next;
                      });
                    }}
                  >
                    <Bookmark
                      className={cn(bookmarked && "fill-current")}
                    />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <section>
              <h2 className="mb-2 text-base font-semibold">
                About this course
              </h2>
              <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
                {displayedAbout}
              </p>
              {canToggle && (
                <Button
                  variant="link"
                  className="mt-1 h-auto px-0"
                  onClick={() => setExpanded((prev) => !prev)}
                >
                  {expanded ? "Show less" : "Show more"}
                  <ChevronDown
                    className={cn(
                      "transition-transform",
                      expanded && "rotate-180"
                    )}
                  />
                </Button>
              )}
            </section>

            <section>
              <h2 className="mb-2 text-base font-semibold">
                Who this course is for
              </h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {COURSE_DETAIL_DATA.suitFor.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-current" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <div className="hidden space-y-4 lg:col-span-1 lg:block">
          <StudyProgressCard progress={COURSE_DETAIL_DATA.progress} />
          <CourseModulesCard
            modules={COURSE_DETAIL_DATA.modules}
            activeId={activeModuleId}
            onSelect={handleSelectModule}
          />
        </div>
      </div>
    </div>
  );
}
