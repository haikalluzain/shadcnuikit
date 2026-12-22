"use client";

import * as React from "react";
import { format } from "date-fns";
import {
  ArrowRight,
  CalendarIcon,
  Circle,
  CircleCheck,
  PlusCircle,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { PM_INITIAL_REMINDERS, type PmReminderItem } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const PRIORITY_DOTS: Record<PmReminderItem["priority"], string> = {
  low: "bg-muted-foreground/40",
  medium: "bg-amber-500",
  high: "bg-red-500",
};

const CATEGORY_ITEMS = [
  { value: "Meeting", label: "Meeting" },
  { value: "Design Education", label: "Design Education" },
  { value: "Customer Support", label: "Customer Support" },
  { value: "Personal", label: "Personal" },
  { value: "Work", label: "Work" },
];

function DateTimePicker({
  date,
  setDate,
}: {
  date: Date | undefined;
  setDate: (next: Date) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const hours = Array.from({ length: 12 }, (_, idx) => 12 - idx);

  const handleTimeChange = (
    type: "hour" | "minute" | "ampm",
    value: string
  ) => {
    const base = date ? new Date(date) : new Date(2026, 11, 21, 10, 0);
    if (type === "hour") {
      const isPm = base.getHours() >= 12;
      base.setHours((Number.parseInt(value, 10) % 12) + (isPm ? 12 : 0));
    } else if (type === "minute") {
      base.setMinutes(Number.parseInt(value, 10));
    } else {
      const hr = base.getHours();
      if (value === "PM" && hr < 12) base.setHours(hr + 12);
      if (value === "AM" && hr >= 12) base.setHours(hr - 12);
    }
    setDate(base);
  };

  return (
    <Popover open={open} onOpenChange={setOpen} modal>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            className={cn(
              "w-full justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
          />
        }
      >
        <CalendarIcon className="mr-2 size-4" />
        {date ? (
          format(date, "MM/dd/yyyy hh:mm aa")
        ) : (
          <span>MM/DD/YYYY hh:mm aa</span>
        )}
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <div className="sm:flex">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(d) => {
              if (d) setDate(d);
            }}
            autoFocus
          />
          <div className="flex h-[300px] flex-col divide-y border-s sm:flex-row sm:divide-x sm:divide-y-0">
            <ScrollArea className="w-64 sm:w-auto">
              <div className="flex p-2 sm:flex-col">
                {hours.map((hr) => (
                  <Button
                    key={hr}
                    type="button"
                    size="icon"
                    variant={
                      date && date.getHours() % 12 === hr % 12
                        ? "default"
                        : "ghost"
                    }
                    className="aspect-square shrink-0 sm:w-full"
                    onClick={() => handleTimeChange("hour", String(hr))}
                  >
                    {hr}
                  </Button>
                ))}
              </div>
              <ScrollBar orientation="horizontal" className="sm:hidden" />
            </ScrollArea>
            <ScrollArea className="w-64 sm:w-auto">
              <div className="flex p-2 sm:flex-col">
                {Array.from({ length: 12 }, (_, idx) => idx * 5).map((min) => (
                  <Button
                    key={min}
                    type="button"
                    size="icon"
                    variant={date && date.getMinutes() === min ? "default" : "ghost"}
                    className="aspect-square shrink-0 sm:w-full"
                    onClick={() => handleTimeChange("minute", String(min))}
                  >
                    {min}
                  </Button>
                ))}
              </div>
              <ScrollBar orientation="horizontal" className="sm:hidden" />
            </ScrollArea>
            <ScrollArea>
              <div className="flex p-2 sm:flex-col">
                {["AM", "PM"].map((period) => (
                  <Button
                    key={period}
                    type="button"
                    size="icon"
                    variant={
                      date &&
                      ((period === "AM" && date.getHours() < 12) ||
                        (period === "PM" && date.getHours() >= 12))
                        ? "default"
                        : "ghost"
                    }
                    className="aspect-square shrink-0 sm:w-full"
                    onClick={() => handleTimeChange("ampm", period)}
                  >
                    {period}
                  </Button>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function RemindersCard() {
  const [reminders, setReminders] = React.useState<PmReminderItem[]>(
    PM_INITIAL_REMINDERS
  );
  const [showAll, setShowAll] = React.useState(false);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>();
  const [noteText, setNoteText] = React.useState("");
  const [priority, setPriority] =
    React.useState<PmReminderItem["priority"]>("medium");
  const [category, setCategory] = React.useState("Meeting");

  const visibleReminders = showAll ? reminders : reminders.slice(0, 5);
  const remainingCount = Math.max(0, reminders.length - 5);

  const toggleCompleted = (id: number) => {
    setReminders((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleAddReminder = () => {
    if (!noteText.trim()) return;
    const draftItem: Omit<PmReminderItem, "id"> = {
      priority,
      date: selectedDate ? format(selectedDate, "MMM d") : "Today",
      time: selectedDate ? format(selectedDate, "HH:mm") : "14:00",
      text: noteText.trim(),
      category: category || "Work",
      completed: false,
    };
    setReminders((prev) => [
      {
        ...draftItem,
        id: prev.reduce((max, item) => Math.max(max, item.id), 0) + 1,
      },
      ...prev,
    ]);
    setNoteText("");
    setPriority("medium");
    setCategory("Meeting");
    setSelectedDate(undefined);
    setDialogOpen(false);
    toast.success("Reminder added.");
  };

  return (
    <Card className="xl:col-span-2">
      <CardHeader>
        <CardTitle>Reminders</CardTitle>
        <CardDescription>Your upcoming tasks and meetings</CardDescription>
        <CardAction>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger render={<Button variant="outline" />}>
              <PlusCircle />
              Set Reminder
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Reminder</DialogTitle>
              </DialogHeader>
              <div className="mt-4 grid space-y-6">
                <div className="grid gap-2">
                  <Label htmlFor="reminder-note">Note</Label>
                  <Input
                    id="reminder-note"
                    placeholder="Enter your reminder"
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                  />
                </div>

                <div className="grid gap-2">
                  <Label>Date</Label>
                  <DateTimePicker
                    date={selectedDate}
                    setDate={setSelectedDate}
                  />
                </div>

                <div className="grid gap-3">
                  <Label>Priority</Label>
                  <RadioGroup
                    value={priority}
                    onValueChange={(val) =>
                      setPriority(String(val) as PmReminderItem["priority"])
                    }
                    className="flex space-x-4"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="low" id="priority-low" />
                      <Label htmlFor="priority-low" className="cursor-pointer">
                        Low
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="medium" id="priority-medium" />
                      <Label
                        htmlFor="priority-medium"
                        className="cursor-pointer"
                      >
                        Medium
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="high" id="priority-high" />
                      <Label htmlFor="priority-high" className="cursor-pointer">
                        High
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="reminder-category">Category</Label>
                  <Select
                    items={CATEGORY_ITEMS}
                    value={category}
                    onValueChange={(val) => {
                      if (val) setCategory(val);
                    }}
                  >
                    <SelectTrigger id="reminder-category" className="w-full">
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
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  type="button"
                  onClick={handleAddReminder}
                  disabled={!noteText.trim()}
                >
                  Add Reminder
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col">
        <ul className="divide-y border-y">
          {visibleReminders.map((item) => (
            <li key={item.id} className="flex items-start gap-3 py-3">
              <span
                className={cn(
                  "mt-1.5 size-2 shrink-0 rounded-full",
                  PRIORITY_DOTS[item.priority]
                )}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p
                  className={cn(
                    "text-sm font-medium",
                    item.completed && "text-muted-foreground line-through"
                  )}
                >
                  {item.text}
                </p>
                <p className="text-muted-foreground text-xs">
                  <span className="capitalize">{item.priority} priority</span> ·{" "}
                  {item.date}, {item.time} · {item.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleCompleted(item.id)}
                aria-label={
                  item.completed
                    ? "Mark reminder incomplete"
                    : "Mark reminder complete"
                }
                className="mt-0.5 inline-flex shrink-0 cursor-pointer"
              >
                {item.completed ? (
                  <CircleCheck className="size-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Circle className="text-muted-foreground/50 size-4 transition-colors hover:text-muted-foreground" />
                )}
              </button>
            </li>
          ))}
        </ul>

        {remainingCount > 0 && (
          <Button
            type="button"
            variant="link"
            size="sm"
            className="text-muted-foreground hover:text-foreground mt-auto self-start px-0 pt-3"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll
              ? "Show fewer reminders"
              : `Show ${remainingCount} more reminders`}{" "}
            <ArrowRight />
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
