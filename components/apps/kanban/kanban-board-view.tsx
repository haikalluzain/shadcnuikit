"use client";

import * as React from "react";
import { format, parseISO } from "date-fns";
import {
  CalendarDays,
  Check,
  GripVertical,
  ListFilter,
  MessageSquare,
  Paperclip,
  Plus,
  PlusCircle,
  Search,
} from "lucide-react";
import {
  kanbanUsers,
  priorityMeta,
  taskProgress,
  type KanbanPriority,
  type KanbanTask,
  type KanbanUser,
} from "@/data/kanban";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Kanban,
  KanbanBoard,
  KanbanColumn,
  KanbanColumnHandle,
  KanbanItem,
  KanbanOverlay,
} from "@/components/apps/kanban/kanban-dnd";
import {
  AddTaskDrawer,
  TaskDetailDrawer,
} from "@/components/apps/kanban/kanban-drawers";
import { useKanbanStore } from "@/components/apps/kanban/kanban-store";

type ProgressBucket = "completed" | "inProgress" | "notStarted";

const STATUS_FILTERS: { value: ProgressBucket; label: string; dot: string }[] = [
  { value: "completed", label: "Completed", dot: "bg-emerald-500" },
  { value: "inProgress", label: "In progress", dot: "bg-amber-500" },
  { value: "notStarted", label: "Not started", dot: "bg-slate-400" },
];

function AssignUsersDialog() {
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState<KanbanUser[]>([]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="border-background bg-muted hover:bg-accent size-8 shrink-0 rounded-full border-2"
            aria-label="Add assignee"
          />
        }
      >
        <Plus className="size-4" />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Assign Users</DialogTitle>
        </DialogHeader>
        <Command className="p-0 **:data-[slot=command-input-wrapper]:p-0">
          <CommandInput placeholder="Search user..." />
          <CommandList>
            <CommandEmpty>No users found.</CommandEmpty>
            <CommandGroup className="px-0">
              {kanbanUsers.map((user) => {
                const isSelected = selected.some((u) => u.name === user.name);
                return (
                  <CommandItem
                    key={user.name}
                    className="flex items-center"
                    data-checked={isSelected}
                    onSelect={() =>
                      setSelected((prev) =>
                        isSelected
                          ? prev.filter((u) => u.name !== user.name)
                          : [...prev, user]
                      )
                    }
                  >
                    <Avatar>
                      <AvatarImage src={user.src} alt={user.name} />
                      <AvatarFallback>{user.fallback}</AvatarFallback>
                    </Avatar>
                    <div className="ml-2">
                      <p className="text-sm leading-none font-medium">
                        {user.name}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {user.email}
                      </p>
                    </div>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
        <DialogFooter className="items-center sm:justify-between">
          {selected.length > 0 ? (
            <div className="flex -space-x-2 overflow-hidden">
              {selected.map((user) => (
                <Avatar
                  key={user.name}
                  className="border-background inline-block border-2"
                >
                  <AvatarImage src={user.src} alt={user.name} />
                  <AvatarFallback>{user.fallback}</AvatarFallback>
                </Avatar>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">
              Select the users to add to this role.
            </p>
          )}
          <Button disabled={selected.length < 1} onClick={() => setOpen(false)}>
            Assign
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ProgressRing({ value }: { value: number }) {
  const circumference = 2 * Math.PI * 16;
  const offset = circumference - (circumference * value) / 100;
  return (
    <div className="relative size-3.5">
      <svg className="size-full -rotate-90" viewBox="0 0 36 36">
        <circle
          cx="18"
          cy="18"
          r="16"
          fill="none"
          className="text-muted stroke-current"
          strokeWidth="4"
        />
        <circle
          cx="18"
          cy="18"
          r="16"
          fill="none"
          className={cn(
            "stroke-current",
            value === 100 ? "text-emerald-500" : "text-foreground"
          )}
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function PriorityChip({ priority }: { priority: KanbanPriority }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium">
      <span
        className={cn("size-1.5 rounded-full", priorityMeta[priority].dot)}
      />
      {priorityMeta[priority].label}
    </span>
  );
}

export function KanbanBoardView() {
  const columns = useKanbanStore((s) => s.columns);
  const setColumns = useKanbanStore((s) => s.setColumns);
  const columnTitles = useKanbanStore((s) => s.columnTitles);
  const addColumn = useKanbanStore((s) => s.addColumn);
  const openAddTask = useKanbanStore((s) => s.openAddTask);
  const openTaskDetail = useKanbanStore((s) => s.openTaskDetail);

  const [addColOpen, setAddColOpen] = React.useState(false);
  const [newColTitle, setNewColTitle] = React.useState("");
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<ProgressBucket[]>([]);
  const [priorityFilter, setPriorityFilter] = React.useState<KanbanPriority[]>(
    []
  );
  const [assigneeFilter, setAssigneeFilter] = React.useState<string[]>([]);

  const toggleItem = <T,>(list: T[], value: T) =>
    list.includes(value) ? list.filter((i) => i !== value) : [...list, value];

  const activeFilterCount =
    statusFilter.length + priorityFilter.length + assigneeFilter.length;
  const hasFilters = Boolean(search.trim()) || activeFilterCount > 0;

  const filteredColumns = React.useMemo(() => {
    const term = search.trim().toLowerCase();
    const out: Record<string, KanbanTask[]> = {};
    for (const [colId, list] of Object.entries(columns)) {
      out[colId] = list.filter((task) => {
        if (term) {
          const hit =
            task.title.toLowerCase().includes(term) ||
            (task.description?.toLowerCase().includes(term) ?? false) ||
            task.users.some((u) => u.name.toLowerCase().includes(term));
          if (!hit) return false;
        }
        if (statusFilter.length > 0) {
          const pct = taskProgress(task);
          const bucket: ProgressBucket =
            pct === 100 ? "completed" : pct > 0 ? "inProgress" : "notStarted";
          if (!statusFilter.includes(bucket)) return false;
        }
        if (
          priorityFilter.length > 0 &&
          !priorityFilter.includes(task.priority)
        ) {
          return false;
        }
        if (
          assigneeFilter.length > 0 &&
          !task.users.some((u) => assigneeFilter.includes(u.name))
        ) {
          return false;
        }
        return true;
      });
    }
    return out;
  }, [columns, search, statusFilter, priorityFilter, assigneeFilter]);

  const handleReorder = React.useCallback(
    (next: Record<string | number, KanbanTask[]>) => {
      const normalized = next as Record<string, KanbanTask[]>;
      if (!hasFilters) {
        setColumns(normalized);
        return;
      }
      const visibleIds = new Set(
        Object.values(normalized)
          .flat()
          .map((t) => t.id)
      );
      const merged: Record<string, KanbanTask[]> = {};
      for (const colId of Object.keys(normalized)) {
        const hidden = (columns[colId] ?? []).filter(
          (t) => !visibleIds.has(t.id)
        );
        merged[colId] = [...normalized[colId], ...hidden];
      }
      setColumns(merged);
    },
    [columns, hasFilters, setColumns]
  );

  const handleAddColumn = () => {
    const trimmed = newColTitle.trim();
    if (!trimmed) return;
    addColumn(trimmed);
    setNewColTitle("");
    setAddColOpen(false);
  };

  return (
    <TooltipProvider>
      <div className="space-y-4">
        <div className="flex flex-row items-center justify-between gap-3">
          <h1 className="text-lg font-semibold tracking-tight">Kanban Board</h1>
          <div className="flex items-center gap-3">
            <div className="flex items-center -space-x-2">
              {kanbanUsers.slice(0, 3).map((user) => (
                <Avatar
                  key={user.name}
                  className="border-background border-2"
                >
                  <AvatarImage src={user.src} alt={user.name} />
                  <AvatarFallback>{user.fallback}</AvatarFallback>
                </Avatar>
              ))}
              {kanbanUsers.length > 3 && (
                <Avatar className="border-background border-2">
                  <AvatarFallback className="text-xs">
                    +{kanbanUsers.length - 3}
                  </AvatarFallback>
                </Avatar>
              )}
              <AssignUsersDialog />
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger render={<Button />}>
                <PlusCircle />
                <span className="hidden lg:inline">Add</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => openAddTask()}>
                  Add task
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setAddColOpen(true)}>
                  Add column
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <Tabs defaultValue="board" className="w-full">
          <div className="mb-2 flex justify-between gap-2">
            <TabsList>
              <TabsTrigger value="board">Board</TabsTrigger>
              <TabsTrigger value="list">List</TabsTrigger>
              <TabsTrigger value="table">Table</TabsTrigger>
            </TabsList>

            <div className="flex gap-2">
              <div className="relative hidden lg:block">
                <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
                <Input
                  placeholder="Search tasks..."
                  className="ps-8"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="lg:hidden">
                <Popover>
                  <PopoverTrigger
                    render={
                      <Button
                        variant="outline"
                        size="icon"
                        aria-label="Search tasks"
                      />
                    }
                  >
                    <Search />
                  </PopoverTrigger>
                  <PopoverContent className="w-[240px] p-0" align="end">
                    <Input
                      placeholder="Search tasks..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <Popover>
                <PopoverTrigger render={<Button variant="outline" />}>
                  <ListFilter />
                  <span className="hidden lg:inline">Filters</span>
                  {activeFilterCount > 0 && (
                    <span className="bg-primary text-primary-foreground flex size-4 items-center justify-center rounded-full text-[10px] font-medium tabular-nums">
                      {activeFilterCount}
                    </span>
                  )}
                </PopoverTrigger>
                <PopoverContent align="end" className="w-72 space-y-4 p-3">
                  <div className="space-y-2">
                    <p className="text-muted-foreground text-xs font-medium">
                      Status
                    </p>
                    <div className="space-y-1.5">
                      {STATUS_FILTERS.map((opt) => (
                        <label
                          key={opt.value}
                          className="flex cursor-pointer items-center gap-2 text-sm"
                        >
                          <Checkbox
                            checked={statusFilter.includes(opt.value)}
                            onCheckedChange={() =>
                              setStatusFilter((prev) =>
                                toggleItem(prev, opt.value)
                              )
                            }
                          />
                          <span
                            className={cn("size-1.5 rounded-full", opt.dot)}
                          />
                          {opt.label}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 border-t pt-3">
                    <p className="text-muted-foreground text-xs font-medium">
                      Priority
                    </p>
                    <div className="space-y-1.5">
                      {(Object.keys(priorityMeta) as KanbanPriority[]).map(
                        (key) => (
                          <label
                            key={key}
                            className="flex cursor-pointer items-center gap-2 text-sm"
                          >
                            <Checkbox
                              checked={priorityFilter.includes(key)}
                              onCheckedChange={() =>
                                setPriorityFilter((prev) =>
                                  toggleItem(prev, key)
                                )
                              }
                            />
                            <span
                              className={cn(
                                "size-1.5 rounded-full",
                                priorityMeta[key].dot
                              )}
                            />
                            {priorityMeta[key].label}
                          </label>
                        )
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 border-t pt-3">
                    <p className="text-muted-foreground text-xs font-medium">
                      Assignee
                    </p>
                    <div className="max-h-36 space-y-1.5 overflow-y-auto pr-1">
                      {kanbanUsers.map((user) => (
                        <label
                          key={user.name}
                          className="flex cursor-pointer items-center gap-2 text-sm"
                        >
                          <Checkbox
                            checked={assigneeFilter.includes(user.name)}
                            onCheckedChange={() =>
                              setAssigneeFilter((prev) =>
                                toggleItem(prev, user.name)
                              )
                            }
                          />
                          <Avatar className="size-4">
                            <AvatarImage src={user.src} alt={user.name} />
                            <AvatarFallback className="text-[8px]">
                              {user.fallback}
                            </AvatarFallback>
                          </Avatar>
                          <span className="truncate">{user.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {activeFilterCount > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => {
                        setStatusFilter([]);
                        setPriorityFilter([]);
                        setAssigneeFilter([]);
                      }}
                    >
                      Clear filters
                    </Button>
                  )}
                </PopoverContent>
              </Popover>

              <Dialog open={addColOpen} onOpenChange={setAddColOpen}>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Add column</DialogTitle>
                  </DialogHeader>
                  <div className="mt-4 flex gap-2">
                    <Input
                      value={newColTitle}
                      onChange={(e) => setNewColTitle(e.target.value)}
                      placeholder="Column name, e.g. Review"
                      autoFocus
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && newColTitle.trim()) {
                          handleAddColumn();
                        }
                      }}
                    />
                    <Button
                      size="icon"
                      disabled={!newColTitle.trim()}
                      onClick={handleAddColumn}
                      aria-label="Create column"
                    >
                      <Check />
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <TabsContent value="board">
            <Kanban
              value={filteredColumns}
              onValueChange={handleReorder}
              getItemValue={(task: KanbanTask) => task.id}
            >
              <KanbanBoard className="overflow-x-auto pb-4 max-sm:snap-x max-sm:snap-mandatory">
                {Object.entries(filteredColumns).map(([colId, tasks]) => (
                  <KanbanColumn
                    key={colId}
                    value={colId}
                    className="w-[340px] min-w-[340px] max-sm:w-full max-sm:min-w-full max-sm:snap-center"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">
                          {columnTitles[colId] ?? colId}
                        </span>
                        <span className="text-muted-foreground text-xs tabular-nums">
                          {tasks.length}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <KanbanColumnHandle
                          aria-label="Drag column"
                          className="text-muted-foreground"
                        >
                          <GripVertical className="size-4" />
                        </KanbanColumnHandle>
                        <Tooltip>
                          <TooltipTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Add task to ${columnTitles[colId] ?? colId}`}
                                className="text-muted-foreground"
                                onClick={() => openAddTask(colId)}
                              />
                            }
                          >
                            <Plus />
                          </TooltipTrigger>
                          <TooltipContent>Add task</TooltipContent>
                        </Tooltip>
                      </div>
                    </div>

                    {tasks.length > 0 ? (
                      <div className="flex flex-col gap-2 p-0.5">
                        {tasks.map((task) => {
                          const pct = taskProgress(task);
                          return (
                            <KanbanItem key={task.id} value={task.id}>
                              <Card
                                className="hover:ring-foreground/20 cursor-pointer gap-3 py-3.5 transition-shadow"
                                onClick={() => openTaskDetail(colId, task.id)}
                              >
                                <CardContent className="space-y-3 px-3.5">
                                  <div className="space-y-1">
                                    <div className="text-sm font-medium">
                                      {task.title}
                                    </div>
                                    {task.description && (
                                      <p className="text-muted-foreground line-clamp-2 text-xs">
                                        {task.description}
                                      </p>
                                    )}
                                  </div>

                                  <div className="text-muted-foreground flex items-center justify-between text-sm">
                                    <div className="flex -space-x-2 overflow-hidden">
                                      {task.users.map((user) => (
                                        <Avatar
                                          key={user.name}
                                          className="border-background size-7 border-2"
                                        >
                                          <AvatarImage
                                            src={user.src}
                                            alt={user.alt}
                                          />
                                          <AvatarFallback>
                                            {user.fallback}
                                          </AvatarFallback>
                                        </Avatar>
                                      ))}
                                    </div>
                                    <div className="flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs tabular-nums">
                                      <ProgressRing value={pct} />
                                      {pct}%
                                    </div>
                                  </div>

                                  <div className="border-t" />

                                  <div className="text-muted-foreground flex items-center justify-between text-xs">
                                    <div className="flex items-center gap-2">
                                      <PriorityChip priority={task.priority} />
                                      {task.dueDate && (
                                        <span className="flex items-center gap-1 text-xs whitespace-nowrap">
                                          <CalendarDays className="size-3.5" />
                                          {format(
                                            parseISO(task.dueDate),
                                            "MMM d"
                                          )}
                                        </span>
                                      )}
                                    </div>
                                    <div className="flex items-center gap-3">
                                      <div className="flex items-center gap-1">
                                        <Paperclip className="size-3.5" />
                                        <span>{task.files?.length ?? 0}</span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <MessageSquare className="size-3.5" />
                                        <span>
                                          {task.commentsList?.length ?? 0}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </KanbanItem>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed px-4 py-8 text-center">
                        <p className="text-muted-foreground text-sm">
                          {hasFilters
                            ? "No tasks match the filters"
                            : "No tasks yet"}
                        </p>
                        {!hasFilters && (
                          <Button
                            variant="outline"
                            onClick={() => openAddTask(colId)}
                          >
                            <Plus />
                            Add task
                          </Button>
                        )}
                      </div>
                    )}
                  </KanbanColumn>
                ))}
              </KanbanBoard>

              <KanbanOverlay>
                <div className="bg-primary/10 h-28 w-[320px] rounded-lg border border-dashed" />
              </KanbanOverlay>
            </Kanban>
          </TabsContent>

          <TabsContent value="list">
            <Card>
              <CardContent className="p-0">
                {Object.entries(filteredColumns).map(([colId, tasks], idx) => (
                  <div key={colId}>
                    <div
                      className={cn(
                        "bg-muted/50 flex items-center gap-2 border-b px-(--card-spacing) py-2",
                        idx > 0 && "border-t"
                      )}
                    >
                      <span className="text-sm font-semibold">
                        {columnTitles[colId] ?? colId}
                      </span>
                      <span className="text-muted-foreground text-xs tabular-nums">
                        {tasks.length}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="ms-auto"
                        aria-label={`Add task to ${columnTitles[colId] ?? colId}`}
                        onClick={() => openAddTask(colId)}
                      >
                        <PlusCircle />
                      </Button>
                    </div>
                    {tasks.length > 0 ? (
                      <div className="divide-y">
                        {tasks.map((task) => (
                          <div
                            key={task.id}
                            className="hover:bg-muted/50 flex cursor-pointer items-center gap-3 px-(--card-spacing) py-3 transition-colors"
                            onClick={() => openTaskDetail(colId, task.id)}
                          >
                            <span
                              className={cn(
                                "size-2 shrink-0 rounded-full",
                                priorityMeta[task.priority].dot
                              )}
                            />
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-sm font-medium">
                                {task.title}
                              </div>
                              <div className="text-muted-foreground truncate text-xs">
                                {task.description}
                              </div>
                            </div>
                            {task.dueDate && (
                              <span className="text-muted-foreground hidden items-center gap-1 text-xs whitespace-nowrap sm:flex">
                                <CalendarDays className="size-3.5" />
                                {format(parseISO(task.dueDate), "MMM d")}
                              </span>
                            )}
                            <div className="hidden -space-x-2 overflow-hidden md:flex">
                              {task.users.map((user) => (
                                <Avatar
                                  key={user.name}
                                  className="border-background size-6 border-2"
                                >
                                  <AvatarImage src={user.src} alt={user.alt} />
                                  <AvatarFallback className="text-[9px]">
                                    {user.fallback}
                                  </AvatarFallback>
                                </Avatar>
                              ))}
                            </div>
                            <span className="text-muted-foreground w-10 text-end text-xs tabular-nums">
                              {taskProgress(task)}%
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground px-(--card-spacing) py-6 text-center text-sm">
                        {hasFilters
                          ? "No tasks match the filters"
                          : "No tasks yet"}
                      </p>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="table">
            <Card>
              <CardContent className="p-0">
                <Table className="min-w-[860px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
                  <TableHeader className="bg-muted/40 [&_th]:text-muted-foreground [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium">
                    <TableRow className="hover:bg-transparent">
                      <TableHead>Task</TableHead>
                      <TableHead className="w-32">Status</TableHead>
                      <TableHead className="w-28">Priority</TableHead>
                      <TableHead className="w-28">Assignees</TableHead>
                      <TableHead className="w-24">Due date</TableHead>
                      <TableHead className="w-40">Progress</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {Object.entries(filteredColumns).flatMap(([colId, tasks]) =>
                      tasks.map((task) => (
                        <TableRow
                          key={task.id}
                          className="cursor-pointer"
                          onClick={() => openTaskDetail(colId, task.id)}
                        >
                          <TableCell>
                            <div className="min-w-0">
                              <div className="truncate text-sm font-medium">
                                {task.title}
                              </div>
                              <div className="text-muted-foreground truncate text-xs">
                                {task.description}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm">
                              {columnTitles[colId] ?? colId}
                            </span>
                          </TableCell>
                          <TableCell>
                            <PriorityChip priority={task.priority} />
                          </TableCell>
                          <TableCell>
                            <div className="flex -space-x-2 overflow-hidden">
                              {task.users.map((user) => (
                                <Avatar
                                  key={user.name}
                                  className="border-background size-6 border-2"
                                >
                                  <AvatarImage src={user.src} alt={user.alt} />
                                  <AvatarFallback className="text-[9px]">
                                    {user.fallback}
                                  </AvatarFallback>
                                </Avatar>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell className="text-muted-foreground whitespace-nowrap">
                            {task.dueDate
                              ? format(parseISO(task.dueDate), "MMM d")
                              : "-"}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress
                                className="bg-muted h-1.5"
                                value={taskProgress(task)}
                              />
                              <span className="text-muted-foreground text-xs tabular-nums">
                                {taskProgress(task)}%
                              </span>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <AddTaskDrawer />
        <TaskDetailDrawer />
      </div>
    </TooltipProvider>
  );
}
