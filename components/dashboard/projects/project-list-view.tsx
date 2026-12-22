"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { differenceInCalendarDays, format } from "date-fns";
import {
  CalendarIcon,
  Clock,
  FileSearch,
  Grid3x3,
  List,
  Plus,
  Search,
  X,
} from "lucide-react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { PM_LIST_PROJECTS, type ProjectListItem } from "@/data/projects";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CATEGORY_ITEMS = [
  { value: "Prototyping", label: "Prototyping" },
  { value: "UI/UX Design", label: "UI/UX Design" },
  { value: "Web Development", label: "Web Development" },
  { value: "Mobile Development", label: "Mobile Development" },
];

const COLOR_OPTIONS = [
  { value: "orange", label: "Orange", dotClass: "bg-orange-500" },
  { value: "blue", label: "Blue", dotClass: "bg-blue-500" },
  { value: "green", label: "Green", dotClass: "bg-green-500" },
  { value: "pink", label: "Pink", dotClass: "bg-pink-500" },
  { value: "red", label: "Red", dotClass: "bg-red-500" },
];

const COLOR_SELECT_ITEMS = COLOR_OPTIONS.map((c) => ({
  value: c.value,
  label: c.label,
}));

const ANCHOR_DATE = new Date(2026, 11, 21);

const newProjectSchema = z
  .object({
    title: z
      .string()
      .min(2, { message: "Project name must be at least 2 characters." })
      .max(60, { message: "Project name must be less than 60 characters." }),
    category: z.string().min(1, { message: "Please select a category." }),
    startDate: z.string().min(1, { message: "Please select a start date." }),
    endDate: z.string().min(1, { message: "Please select an end date." }),
    color: z.string().min(1, { message: "Please select a color." }),
  })
  .refine((v) => new Date(v.endDate) > new Date(v.startDate), {
    message: "End date must be after the start date.",
    path: ["endDate"],
  });

type NewProjectValues = z.infer<typeof newProjectSchema>;

function computeTimeLeft(endDateIso: string) {
  const days = differenceInCalendarDays(
    new Date(`${endDateIso}T00:00:00`),
    ANCHOR_DATE
  );
  if (days <= 0) return "0 week left";
  const weeks = Math.max(1, Math.ceil(days / 7));
  return weeks === 1 ? "1 week left" : `${weeks} weeks left`;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function TimeLeftBadge({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const isUrgent = value.startsWith("1 ");
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap",
        className
      )}
    >
      <Clock
        className={cn(
          "size-3",
          isUrgent ? "text-amber-500" : "text-muted-foreground"
        )}
      />
      {value}
    </span>
  );
}

const PROJECT_COLOR_STYLES: Record<
  string,
  { color: string; progressColor: string; badgeColor: string }
> = {
  blue: {
    color: "bg-blue-200",
    progressColor: "bg-blue-500",
    badgeColor: "bg-blue-500",
  },
  purple: {
    color: "bg-purple-200",
    progressColor: "bg-purple-500",
    badgeColor: "bg-purple-500",
  },
  orange: {
    color: "bg-orange-200",
    progressColor: "bg-orange-500",
    badgeColor: "bg-orange-500",
  },
  green: {
    color: "bg-green-200",
    progressColor: "bg-green-500",
    badgeColor: "bg-green-500",
  },
  red: {
    color: "bg-red-200",
    progressColor: "bg-red-500",
    badgeColor: "bg-red-500",
  },
  yellow: {
    color: "bg-yellow-200",
    progressColor: "bg-yellow-500",
    badgeColor: "bg-yellow-500",
  },
};

function NewProjectDrawer({
  onCreateProject,
}: {
  onCreateProject: (project: Omit<ProjectListItem, "id">) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const [tasks, setTasks] = React.useState<
    Array<{ id: number; title: string; done: boolean }>
  >([]);
  const [taskInput, setTaskInput] = React.useState("");

  const form = useForm<NewProjectValues>({
    resolver: zodResolver(newProjectSchema),
    defaultValues: {
      title: "",
      category: "",
      startDate: "",
      endDate: "",
      color: "blue",
    },
  });

  const endDateVal = useWatch({ control: form.control, name: "endDate" });
  const taskProgress =
    tasks.length > 0
      ? Math.round((tasks.filter((t) => t.done).length / tasks.length) * 100)
      : 0;

  const addTask = () => {
    const trimmed = taskInput.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      ...prev,
      { id: prev.length + 1, title: trimmed, done: false },
    ]);
    setTaskInput("");
  };

  const handleSubmit = (values: NewProjectValues) => {
    const timeLeft = computeTimeLeft(values.endDate);
    const palette = PROJECT_COLOR_STYLES[values.color] ?? PROJECT_COLOR_STYLES.blue;
    onCreateProject({
      title: values.title,
      subtitle: values.category,
      progress: taskProgress || 25,
      timeLeft,
      date: format(new Date(`${values.startDate}T00:00:00`), "MMM d, yyyy"),
      ...palette,
      team: [
        { id: 1, name: "Toby Belhome", avatar: "/avatars/toby.jpg" },
        { id: 2, name: "Hally Chen", avatar: "/avatars/hally.jpg" },
      ],
    });
    toast.success("Project created", {
      description: `${values.title} has been successfully added with ${tasks.length} tasks (${taskProgress}% completed, ${timeLeft}).`,
    });
    form.reset();
    setTasks([]);
    setTaskInput("");
    setOpen(false);
  };

  return (
    <Drawer swipeDirection="right" open={open} onOpenChange={setOpen}>
      <DrawerTrigger render={<Button className="max-sm:px-2.5" />}>
        <Plus />
        <span className="max-sm:sr-only">New Project</span>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>New Project</DrawerTitle>
          <DrawerDescription>
            Fill out the form to create a new project.
          </DrawerDescription>
        </DrawerHeader>
        <div className="overflow-y-auto px-4 pt-3 pb-4">
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <Controller
              control={form.control}
              name="title"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="new-project-name">
                    Project Name
                  </FieldLabel>
                  <Input
                    id="new-project-name"
                    placeholder="Enter project name"
                    {...field}
                  />
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="category"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Category</FieldLabel>
                  <Select
                    items={CATEGORY_ITEMS}
                    value={field.value}
                    onValueChange={(val) => {
                      if (val) field.onChange(val);
                    }}
                  >
                    <SelectTrigger className="w-full" aria-label="Category">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      <SelectGroup>
                        {CATEGORY_ITEMS.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              {(["startDate", "endDate"] as const).map((fieldName) => (
                <Controller
                  key={fieldName}
                  control={form.control}
                  name={fieldName}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>
                        {fieldName === "startDate" ? "Start Date" : "End Date"}
                      </FieldLabel>
                      <Popover>
                        <PopoverTrigger
                          render={
                            <Button
                              type="button"
                              variant="outline"
                              className={cn(
                                "w-full justify-between pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            />
                          }
                        >
                          {field.value ? (
                            format(new Date(`${field.value}T00:00:00`), "PP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ms-auto size-4 opacity-50" />
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={
                              field.value
                                ? new Date(`${field.value}T00:00:00`)
                                : undefined
                            }
                            onSelect={(d) =>
                              field.onChange(d ? format(d, "yyyy-MM-dd") : "")
                            }
                            className="p-3"
                          />
                        </PopoverContent>
                      </Popover>
                      {fieldState.error && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              ))}
            </div>

            {endDateVal && (
              <p className="text-xs text-muted-foreground">
                Time left: {computeTimeLeft(endDateVal)}
              </p>
            )}

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Tasks</span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {taskProgress}% completed
                </span>
              </div>
              <Progress value={taskProgress} />
              <div className="flex gap-2">
                <Input
                  placeholder="Add a task"
                  value={taskInput}
                  onChange={(e) => setTaskInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTask();
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Add task"
                  onClick={addTask}
                >
                  <Plus />
                </Button>
              </div>
              {tasks.length > 0 && (
                <div className="space-y-1.5">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm"
                    >
                      <Checkbox
                        checked={task.done}
                        onCheckedChange={() =>
                          setTasks((prev) =>
                            prev.map((item) =>
                              item.id === task.id
                                ? { ...item, done: !item.done }
                                : item
                            )
                          )
                        }
                        aria-label={`Mark ${task.title} as done`}
                      />
                      <span
                        className={cn(
                          "flex-1 truncate",
                          task.done && "text-muted-foreground line-through"
                        )}
                      >
                        {task.title}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Remove ${task.title}`}
                        onClick={() =>
                          setTasks((prev) =>
                            prev.filter((item) => item.id !== task.id)
                          )
                        }
                      >
                        <X />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Controller
              control={form.control}
              name="color"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Color</FieldLabel>
                  <Select
                    items={COLOR_SELECT_ITEMS}
                    value={field.value}
                    onValueChange={(val) => {
                      if (val) field.onChange(val);
                    }}
                  >
                    <SelectTrigger className="w-full" aria-label="Color">
                      <SelectValue placeholder="Select a color" />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      <SelectGroup>
                        {COLOR_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            <div className="flex items-center gap-2">
                              <span
                                className={cn(
                                  "size-3 shrink-0 rounded-full",
                                  opt.dotClass
                                )}
                              />
                              {opt.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">
                Create Project
              </Button>
            </div>
          </form>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export function ProjectListView() {
  const [projects, setProjects] =
    React.useState<ProjectListItem[]>(PM_LIST_PROJECTS);
  const [search, setSearch] = React.useState("");
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");

  const filtered = React.useMemo(
    () =>
      projects.filter((p) =>
        `${p.title} ${p.subtitle}`.toLowerCase().includes(search.toLowerCase())
      ),
    [projects, search]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="space-y-1">
          <h1 className="text-lg font-semibold tracking-tight">Projects</h1>
          <p className="text-sm text-muted-foreground">
            List of your ongoing projects
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-full lg:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 opacity-50" />
            <Input
              placeholder="Search projects..."
              className="ps-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div
            data-slot="button-group"
            className="flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 [&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none"
          >
            <Button
              variant="outline"
              size="icon"
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              className={cn(viewMode === "grid" && "bg-muted")}
              onClick={() => setViewMode("grid")}
            >
              <Grid3x3 />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="List view"
              aria-pressed={viewMode === "list"}
              className={cn(viewMode === "list" && "bg-muted")}
              onClick={() => setViewMode("list")}
            >
              <List />
            </Button>
          </div>

          <NewProjectDrawer
            onCreateProject={(project) =>
              setProjects((prev) => [
                {
                  ...project,
                  id: prev.reduce((max, item) => Math.max(max, item.id), 0) + 1,
                },
                ...prev,
              ])
            }
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 rounded-full bg-muted/30 p-6">
            <FileSearch className="size-10 text-muted-foreground" />
          </div>
          <h3 className="mb-1 text-lg font-medium">No projects found</h3>
          <p className="text-sm text-muted-foreground">
            We couldn&apos;t find any projects matching &quot;{search}&quot;.
          </p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-4">
          {filtered.map((project) => (
            <Link
              key={project.id}
              href="/dashboard/project-detail"
              className="h-full"
            >
              <Card className="h-full transition-colors hover:bg-muted/30">
                <CardHeader>
                  <CardTitle className="truncate">{project.title}</CardTitle>
                  <CardDescription>{project.subtitle}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CalendarIcon className="size-3.5" />
                    Started {project.date}
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium tabular-nums">
                        {project.progress}%
                      </span>
                    </div>
                    <Progress
                      value={project.progress}
                      trackClassName="h-1.5 bg-muted"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background">
                      {project.team.map((member, idx) => (
                        <Avatar key={`${member.id}-${idx}`} className="size-7">
                          <AvatarImage
                            src={member.avatar}
                            alt={member.name}
                          />
                          <AvatarFallback className="text-xs">
                            {getInitials(member.name)}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                    <TimeLeftBadge value={project.timeLeft} />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((project) => (
            <Link key={project.id} href="/dashboard/project-detail">
              <Card className="transition-colors hover:bg-muted/30">
                <CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
                  <div className="md:w-64">
                    <div className="text-sm font-medium">{project.title}</div>
                    <div className="text-sm text-muted-foreground">
                      {project.subtitle}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground md:w-28">
                    Started {project.date}
                  </div>
                  <div className="flex flex-1 items-center gap-3">
                    <Progress
                      value={project.progress}
                      trackClassName="h-1.5 flex-1 bg-muted"
                    />
                    <span className="w-10 text-end text-xs font-medium tabular-nums">
                      {project.progress}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 md:justify-end">
                    <div className="flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background">
                      {project.team.map((member, idx) => (
                        <Avatar key={`${member.id}-${idx}`} className="size-7">
                          <AvatarImage
                            src={member.avatar}
                            alt={member.name}
                          />
                          <AvatarFallback className="text-xs">
                            {getInitials(member.name)}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                    <TimeLeftBadge
                      value={project.timeLeft}
                      className="w-28 justify-center"
                    />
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
