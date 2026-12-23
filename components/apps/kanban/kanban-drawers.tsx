"use client";

import * as React from "react";
import { format, parseISO } from "date-fns";
import {
  CalendarDays,
  Check,
  File as FileIcon,
  ListTodo,
  MessageSquare,
  Paperclip,
  Pencil,
  Plus,
  Send,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  kanbanUsers,
  priorityMeta,
  taskProgress,
  type KanbanPriority,
} from "@/data/kanban";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useKanbanStore } from "@/components/apps/kanban/kanban-store";

const PRIORITY_ITEMS = (Object.keys(priorityMeta) as KanbanPriority[]).map(
  (key) => ({
    value: key,
    label: priorityMeta[key].label,
    dot: priorityMeta[key].dot,
  })
);

const ASSIGNEE_ITEMS = kanbanUsers.map((u) => ({
  value: u.name,
  label: u.name,
}));

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const unit = Math.floor(Math.log(bytes) / Math.log(1024));
  const value = parseFloat((bytes / 1024 ** unit).toFixed(1));
  return `${value} ${["B", "KB", "MB", "GB"][unit] ?? "B"}`;
}

export function AddTaskDrawer() {
  const open = useKanbanStore((s) => s.addTaskOpen);
  const initialColumn = useKanbanStore((s) => s.addTaskColumn);
  const columnTitles = useKanbanStore((s) => s.columnTitles);
  const addTask = useKanbanStore((s) => s.addTask);
  const closeAddTask = useKanbanStore((s) => s.closeAddTask);

  const [columnId, setColumnId] = React.useState("");
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [priority, setPriority] = React.useState<KanbanPriority>("medium");
  const [assignee, setAssignee] = React.useState("");
  const [dueDate, setDueDate] = React.useState("");

  const effectiveColumnId =
    columnId || initialColumn || Object.keys(columnTitles)[0] || "";

  const statusItems = React.useMemo(
    () =>
      Object.entries(columnTitles).map(([value, label]) => ({ value, label })),
    [columnTitles]
  );

  const resetAndClose = () => {
    closeAddTask();
    setColumnId("");
    setTitle("");
    setDescription("");
    setPriority("medium");
    setAssignee("");
    setDueDate("");
  };

  const columnName = effectiveColumnId
    ? (columnTitles[effectiveColumnId] ?? effectiveColumnId)
    : "";

  return (
    <Drawer
      swipeDirection="right"
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) resetAndClose();
      }}
    >
      <DrawerContent className="[--drawer-content-width:100%] sm:[--drawer-content-width:28rem]">
        <DrawerHeader className="border-b pb-4">
          <DrawerTitle>Add task</DrawerTitle>
          <DrawerDescription>
            {columnName ? `New task in ${columnName}` : "Create a new task"}
          </DrawerDescription>
        </DrawerHeader>

        <div className="grid gap-4 overflow-y-auto p-4">
          <div className="space-y-1.5">
            <Label htmlFor="task-status">Status</Label>
            <Select
              items={statusItems}
              value={effectiveColumnId}
              onValueChange={(value) => value && setColumnId(value)}
            >
              <SelectTrigger id="task-status" className="w-full">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {statusItems.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="task-title">Title</Label>
            <Input
              id="task-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="task-description">Description</Label>
            <Textarea
              id="task-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Add more details..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="task-priority">Priority</Label>
              <Select
                items={PRIORITY_ITEMS}
                value={priority}
                onValueChange={(value) =>
                  value && setPriority(value as KanbanPriority)
                }
              >
                <SelectTrigger id="task-priority" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectGroup>
                    {PRIORITY_ITEMS.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        <span className={cn("size-1.5 rounded-full", item.dot)} />
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="task-due-date">Due date</Label>
              <Input
                id="task-due-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="task-assignee">Assignee</Label>
            <Select
              items={ASSIGNEE_ITEMS}
              value={assignee}
              onValueChange={(value) => value && setAssignee(value)}
            >
              <SelectTrigger id="task-assignee" className="w-full">
                <SelectValue placeholder="Pick a team member" />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {kanbanUsers.map((user) => (
                    <SelectItem key={user.name} value={user.name}>
                      <Avatar className="size-5">
                        <AvatarImage src={user.src} alt={user.name} />
                        <AvatarFallback className="text-[9px]">
                          {user.fallback}
                        </AvatarFallback>
                      </Avatar>
                      {user.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DrawerFooter className="mt-auto flex-row justify-end border-t pt-4">
          <Button variant="outline" onClick={resetAndClose}>
            Cancel
          </Button>
          <Button
            disabled={!title.trim() || !effectiveColumnId}
            onClick={() => {
              if (!effectiveColumnId || !title.trim()) return;
              const picked = kanbanUsers.find((u) => u.name === assignee);
              addTask(effectiveColumnId, {
                id: `task-${Date.now()}`,
                title: title.trim(),
                description: description.trim() || undefined,
                priority,
                dueDate: dueDate || undefined,
                users: picked ? [picked] : [],
                subtasks: [],
                commentsList: [],
                files: [],
              });
              toast.success(`Task added to ${columnName}`);
              resetAndClose();
            }}
          >
            Add task
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted-foreground w-24 shrink-0 text-sm">
        {label}
      </span>
      <div className="flex min-w-0 flex-1 justify-end">{children}</div>
    </div>
  );
}

function SectionHeading({
  icon: Icon,
  count,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  count?: number;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="text-muted-foreground size-4" />
      <span className="font-semibold">{children}</span>
      {count !== undefined && <Badge variant="outline">{count}</Badge>}
    </div>
  );
}

export function TaskDetailDrawer() {
  const detailRef = useKanbanStore((s) => s.detailTask);
  const columns = useKanbanStore((s) => s.columns);
  const columnTitles = useKanbanStore((s) => s.columnTitles);
  const closeTaskDetail = useKanbanStore((s) => s.closeTaskDetail);
  const moveTask = useKanbanStore((s) => s.moveTask);
  const addSubtask = useKanbanStore((s) => s.addSubtask);
  const toggleSubtask = useKanbanStore((s) => s.toggleSubtask);
  const addComment = useKanbanStore((s) => s.addComment);
  const addFile = useKanbanStore((s) => s.addFile);
  const updateTask = useKanbanStore((s) => s.updateTask);

  const [subtaskText, setSubtaskText] = React.useState("");
  const [commentText, setCommentText] = React.useState("");
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState({
    title: "",
    description: "",
    priority: "medium" as KanbanPriority,
    dueDate: "",
  });
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const task = detailRef
    ? columns[detailRef.columnId]?.find((item) => item.id === detailRef.taskId)
    : undefined;

  const statusItems = React.useMemo(
    () =>
      Object.entries(columnTitles).map(([value, label]) => ({ value, label })),
    [columnTitles]
  );

  const subtasks = task?.subtasks ?? [];
  const doneCount = subtasks.filter((s) => s.done).length;
  const files = task?.files ?? [];
  const comments = task?.commentsList ?? [];

  const handleAddSubtask = () => {
    if (!detailRef || !subtaskText.trim()) return;
    addSubtask(detailRef.columnId, detailRef.taskId, subtaskText.trim());
    setSubtaskText("");
  };

  const handleAddComment = () => {
    if (!detailRef || !commentText.trim()) return;
    addComment(detailRef.columnId, detailRef.taskId, commentText.trim());
    setCommentText("");
  };

  return (
    <Drawer
      swipeDirection="right"
      open={detailRef !== null}
      onOpenChange={(open) => {
        if (!open) {
          setEditing(false);
          closeTaskDetail();
        }
      }}
    >
      <DrawerContent className="[--drawer-content-width:100%] sm:[--drawer-content-width:32rem]">
        <DrawerHeader className="border-b pb-4">
          <div className="flex items-center justify-between gap-2">
            <DrawerTitle>Task details</DrawerTitle>
            {task &&
              (editing ? (
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => setEditing(false)}
                    aria-label="Cancel editing"
                  >
                    <X />
                  </Button>
                  <Button
                    size="icon-sm"
                    disabled={!draft.title.trim()}
                    aria-label="Save changes"
                    onClick={() => {
                      if (!detailRef || !draft.title.trim()) return;
                      updateTask(detailRef.columnId, detailRef.taskId, (item) => ({
                        ...item,
                        title: draft.title.trim(),
                        description: draft.description.trim() || undefined,
                        priority: draft.priority,
                        dueDate: draft.dueDate || undefined,
                      }));
                      setEditing(false);
                    }}
                  >
                    <Check />
                  </Button>
                </div>
              ) : (
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Edit task"
                  onClick={() => {
                    setDraft({
                      title: task.title,
                      description: task.description ?? "",
                      priority: task.priority,
                      dueDate: task.dueDate ?? "",
                    });
                    setEditing(true);
                  }}
                >
                  <Pencil />
                </Button>
              ))}
          </div>
          <DrawerDescription className="sr-only">
            Details, subtasks, files, and comments for this task
          </DrawerDescription>
        </DrawerHeader>

        {task && detailRef && (
          <div className="space-y-6 overflow-y-auto p-4">
            {editing ? (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="detail-title">Title</Label>
                  <Input
                    id="detail-title"
                    value={draft.title}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, title: e.target.value }))
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="detail-description">Description</Label>
                  <Textarea
                    id="detail-description"
                    rows={3}
                    value={draft.description}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <h2 className="text-lg leading-snug font-semibold">
                  {task.title}
                </h2>
                {task.description && (
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {task.description}
                  </p>
                )}
              </div>
            )}

            <div className="space-y-3">
              <DetailRow label="Status">
                <Select
                  items={statusItems}
                  value={detailRef.columnId}
                  onValueChange={(value) => {
                    if (value) moveTask(detailRef.taskId, detailRef.columnId, value);
                  }}
                >
                  <SelectTrigger size="sm" className="w-fit">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent align="end" alignItemWithTrigger={false}>
                    <SelectGroup>
                      {statusItems.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </DetailRow>

              <DetailRow label="Priority">
                {editing ? (
                  <Select
                    items={PRIORITY_ITEMS}
                    value={draft.priority}
                    onValueChange={(value) =>
                      value &&
                      setDraft((prev) => ({
                        ...prev,
                        priority: value as KanbanPriority,
                      }))
                    }
                  >
                    <SelectTrigger size="sm" className="w-fit">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent align="end" alignItemWithTrigger={false}>
                      <SelectGroup>
                        {PRIORITY_ITEMS.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            <span
                              className={cn("size-1.5 rounded-full", item.dot)}
                            />
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                ) : (
                  <Badge variant="outline">
                    <span
                      className={cn(
                        "size-1.5 rounded-full",
                        priorityMeta[task.priority].dot
                      )}
                    />
                    {priorityMeta[task.priority].label}
                  </Badge>
                )}
              </DetailRow>

              {editing ? (
                <DetailRow label="Due date">
                  <Input
                    type="date"
                    className="h-8 w-fit"
                    value={draft.dueDate}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, dueDate: e.target.value }))
                    }
                  />
                </DetailRow>
              ) : (
                task.dueDate && (
                  <DetailRow label="Due date">
                    <span className="flex items-center gap-1.5 text-sm">
                      <CalendarDays className="text-muted-foreground size-3.5" />
                      {format(parseISO(task.dueDate), "MMM d, yyyy")}
                    </span>
                  </DetailRow>
                )
              )}

              <DetailRow label="Assignees">
                {task.users.length > 0 ? (
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {task.users.map((user) => (
                        <Avatar
                          key={user.name}
                          className="border-background size-6 border-2"
                        >
                          <AvatarImage src={user.src} alt={user.name} />
                          <AvatarFallback className="text-[9px]">
                            {user.fallback}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                    <span className="text-muted-foreground truncate text-sm">
                      {task.users.map((u) => u.name).join(", ")}
                    </span>
                  </div>
                ) : (
                  <span className="text-muted-foreground text-sm">
                    Unassigned
                  </span>
                )}
              </DetailRow>

              <DetailRow label="Progress">
                <div className="flex w-40 items-center gap-2">
                  <Progress className="h-1.5" value={taskProgress(task)} />
                  <span className="text-muted-foreground text-xs tabular-nums">
                    {taskProgress(task)}%
                  </span>
                </div>
              </DetailRow>
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <SectionHeading icon={ListTodo} count={subtasks.length}>
                  Subtasks
                </SectionHeading>
                {subtasks.length > 0 && (
                  <span className="text-muted-foreground text-xs tabular-nums">
                    {doneCount} of {subtasks.length} done
                  </span>
                )}
              </div>
              {subtasks.length > 0 && (
                <div className="divide-y rounded-lg border">
                  {subtasks.map((st) => (
                    <label
                      key={st.id}
                      className="hover:bg-muted/50 flex cursor-pointer items-center gap-3 px-3 py-2.5 transition-colors"
                    >
                      <Checkbox
                        checked={st.done}
                        onCheckedChange={() =>
                          toggleSubtask(detailRef.columnId, detailRef.taskId, st.id)
                        }
                      />
                      <span
                        className={cn(
                          "text-sm",
                          st.done && "text-muted-foreground line-through"
                        )}
                      >
                        {st.title}
                      </span>
                    </label>
                  ))}
                </div>
              )}
              <div className="flex gap-2">
                <Input
                  value={subtaskText}
                  onChange={(e) => setSubtaskText(e.target.value)}
                  placeholder="Add a subtask..."
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleAddSubtask();
                  }}
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleAddSubtask}
                  disabled={!subtaskText.trim()}
                  aria-label="Add subtask"
                >
                  <Plus />
                </Button>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <SectionHeading icon={Paperclip} count={files.length}>
                  Attachments
                </SectionHeading>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Plus />
                  Add file
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    const list = e.target.files;
                    if (!list) return;
                    Array.from(list).forEach((file) => {
                      addFile(detailRef.columnId, detailRef.taskId, {
                        name: file.name,
                        size: formatBytes(file.size),
                      });
                    });
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                />
              </div>
              {files.length > 0 ? (
                <div className="divide-y rounded-lg border">
                  {files.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center gap-3 px-3 py-2.5"
                    >
                      <div className="bg-muted flex size-8 shrink-0 items-center justify-center rounded-md border">
                        <FileIcon className="text-muted-foreground size-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium">
                          {file.name}
                        </div>
                        <div className="text-muted-foreground text-xs">
                          {file.size}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-sm">
                  No files attached yet.
                </p>
              )}
            </div>

            <Separator />

            <div className="space-y-3">
              <SectionHeading icon={MessageSquare} count={comments.length}>
                Comments
              </SectionHeading>
              <div className="flex gap-2">
                <Input
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleAddComment();
                  }}
                />
                <Button
                  size="icon"
                  onClick={handleAddComment}
                  disabled={!commentText.trim()}
                  aria-label="Send comment"
                >
                  <Send />
                </Button>
              </div>
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="flex gap-3">
                    <Avatar className="size-7 shrink-0">
                      {comment.avatar && (
                        <AvatarImage src={comment.avatar} alt={comment.author} />
                      )}
                      <AvatarFallback className="text-[10px]">
                        {comment.author
                          .split(" ")
                          .map((part) => part[0] ?? "")
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-medium">
                          {comment.author}
                        </span>
                        <span className="text-muted-foreground text-xs">
                          {comment.date}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {comment.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  );
}
