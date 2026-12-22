"use client";

import * as React from "react";
import { CirclePlus } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  CRM_INITIAL_TASKS,
  type CrmTaskItem,
  type CrmTaskPriority,
} from "@/data/crm";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const PRIORITY_DOTS: Record<CrmTaskPriority, string> = {
  high: "bg-red-500",
  medium: "bg-amber-500",
  low: "bg-muted-foreground/50",
};

const PRIORITY_OPTIONS = [
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export function CrmRecentTasksCard() {
  const [tasks, setTasks] = React.useState<CrmTaskItem[]>(CRM_INITIAL_TASKS);
  const [open, setOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [dueDate, setDueDate] = React.useState("Tomorrow");
  const [priority, setPriority] = React.useState<CrmTaskPriority>("medium");

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      {
        id: String(Date.now()),
        title: trimmed,
        description: description.trim() || "Follow-up task",
        completed: false,
        dueDate: dueDate.trim() || "Tomorrow",
        priority,
      },
      ...prev,
    ]);
    setTitle("");
    setDescription("");
    setDueDate("Tomorrow");
    setPriority("medium");
    setOpen(false);
    toast.success(`Added task "${trimmed}".`);
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Tasks</CardTitle>
        <CardDescription>Track and manage your upcoming tasks</CardDescription>
        <CardAction>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={<Button type="button" variant="outline" />}>
              <CirclePlus /> Add Task
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add Task</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreateTask} className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="crm-task-title">Task Title</Label>
                  <Input
                    id="crm-task-title"
                    placeholder="Follow up with client..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="crm-task-desc">Description</Label>
                  <Input
                    id="crm-task-desc"
                    placeholder="Short description..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="grid gap-2">
                    <Label htmlFor="crm-task-due">Due Date</Label>
                    <Input
                      id="crm-task-due"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>Priority</Label>
                    <Select
                      items={PRIORITY_OPTIONS}
                      value={priority}
                      onValueChange={(val) => {
                        if (val) setPriority(val as CrmTaskPriority);
                      }}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent alignItemWithTrigger={false}>
                        <SelectGroup>
                          {PRIORITY_OPTIONS.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">Save Task</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </CardAction>
      </CardHeader>

      <CardContent>
        <ul className="divide-y">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
            >
              <Checkbox
                checked={task.completed}
                onCheckedChange={() => toggleTask(task.id)}
                className="mt-0.5"
                aria-label={`Mark "${task.title}" as done`}
              />
              <div className="min-w-0 flex-1 space-y-1">
                <p
                  className={cn(
                    "text-sm leading-none font-medium",
                    task.completed && "text-muted-foreground line-through"
                  )}
                >
                  {task.title}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {task.description}
                </p>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      PRIORITY_DOTS[task.priority]
                    )}
                  />
                  <span className="capitalize">{task.priority}</span>
                  {" · Due "}
                  {task.dueDate}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
