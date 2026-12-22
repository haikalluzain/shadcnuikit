"use client";

import * as React from "react";
import {
  Check,
  Circle,
  CircleCheck,
  CodeXml,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Info,
  Link as LinkIcon,
  Plus,
  Share2,
  TrendingUp,
  Upload,
  Video,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  PM_DETAIL_ACTIVITY,
  PM_DETAIL_DELIVERABLES,
  PM_DETAIL_FILES,
  PM_DETAIL_INFO,
  PM_DETAIL_MILESTONES,
  PM_DETAIL_SUCCESS_METRICS,
  PM_DETAIL_TASKS,
  PM_DETAIL_TEAM,
  PM_DETAIL_TIMELINE,
  type ProjectDetailFile,
  type ProjectDetailTask,
} from "@/data/projects";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const PROJECT_SHARE_URL = "shadcnuikit.com/project/saas-blog-growth";

const ACCESS_ITEMS = [
  { value: "view", label: "Can view" },
  { value: "edit", label: "Can edit" },
];

function AccessSelect() {
  const [val, setVal] = React.useState("view");
  return (
    <Select
      items={ACCESS_ITEMS}
      value={val}
      onValueChange={(next) => {
        if (next) setVal(next);
      }}
    >
      <SelectTrigger size="sm" className="border-none shadow-none">
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end" alignItemWithTrigger={false}>
        <SelectGroup>
          {ACCESS_ITEMS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

function SharePopover() {
  const [open, setOpen] = React.useState(false);
  const [emailInput, setEmailInput] = React.useState("");
  const [collaborators, setCollaborators] = React.useState<
    Array<{ email: string; avatar?: string }>
  >([
    { email: "sarah@acmecloud.com", avatar: "/avatars/hally.jpg" },
    { email: "priya@acmecloud.com", avatar: "/avatars/sofia.jpg" },
  ]);

  const handleInvite = () => {
    const trimmed = emailInput.trim();
    if (!trimmed.includes("@")) return;
    if (collaborators.some((c) => c.email === trimmed)) {
      toast.info("This person is already invited.");
      return;
    }
    setCollaborators((prev) => [...prev, { email: trimmed }]);
    setEmailInput("");
    toast.success(`Invitation sent to ${trimmed}.`);
  };

  const copyValue = (text: string, msg: string) => {
    void navigator.clipboard?.writeText(text);
    toast.success(msg);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button variant="outline" />}>
        <Share2 /> Share
      </PopoverTrigger>
      <PopoverContent align="end" className="w-96 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold">Share Project</h3>
            <p className="text-xs text-muted-foreground">
              Manage who has access to this project.
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Close"
            onClick={() => setOpen(false)}
          >
            <X />
          </Button>
        </div>

        <Tabs defaultValue="share">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="share">Share</TabsTrigger>
            <TabsTrigger value="publish">Publish</TabsTrigger>
            <TabsTrigger value="export">Export</TabsTrigger>
          </TabsList>

          <TabsContent value="share" className="mt-2 space-y-4">
            <div className="space-y-2 rounded-lg border p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Direct link</span>
                <AccessSelect />
              </div>
              <p className="text-xs text-muted-foreground">
                Anyone with the direct link can view.
              </p>
              <div className="relative">
                <LinkIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 opacity-50" />
                <Input
                  readOnly
                  value={PROJECT_SHARE_URL}
                  className="ps-9 text-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="space-y-1">
                <span className="text-sm font-medium">
                  Invite to collaborate
                </span>
                <p className="text-xs text-muted-foreground">
                  Add team members by username or email.
                </p>
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Email or username"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleInvite();
                  }}
                />
                <Button
                  variant="outline"
                  onClick={handleInvite}
                  disabled={!emailInput.includes("@")}
                >
                  Invite
                </Button>
              </div>
              <div className="divide-y">
                {collaborators.map((c) => (
                  <div
                    key={c.email}
                    className="flex items-center gap-2 py-1.5"
                  >
                    <Avatar className="size-6">
                      {c.avatar ? (
                        <AvatarImage src={c.avatar} alt={c.email} />
                      ) : null}
                      <AvatarFallback className="text-xs">
                        {c.email.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="min-w-0 truncate text-sm">{c.email}</span>
                    <div className="ms-auto shrink-0">
                      <AccessSelect />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="publish" className="mt-2 space-y-3">
            <p className="text-sm text-muted-foreground">
              Publish a read-only version of this project to the web. Anyone
              with the public link can see progress, tasks, and the timeline.
            </p>
            <Button
              size="sm"
              onClick={() => toast.success("Project published to the web.")}
            >
              Publish to Web
            </Button>
          </TabsContent>

          <TabsContent value="export" className="mt-2 space-y-3">
            <p className="text-sm text-muted-foreground">
              Download a snapshot of this project including tasks, milestones,
              and budget.
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => toast.success("Exporting project as PDF.")}
              >
                Export as PDF
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toast.success("Exporting project as CSV.")}
              >
                Export as CSV
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        <Separator />

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              copyValue(
                `https://${PROJECT_SHARE_URL}`,
                "Link copied to clipboard."
              )
            }
          >
            <Copy /> Copy link
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              copyValue(
                `<iframe src="https://${PROJECT_SHARE_URL}/embed" width="800" height="600"></iframe>`,
                "Embed code copied to clipboard."
              )
            }
          >
            <CodeXml /> Embed
          </Button>
          <Button
            size="sm"
            className="ms-auto"
            onClick={() => setOpen(false)}
          >
            Done
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function AddNotePopover() {
  const [open, setOpen] = React.useState(false);
  const [note, setNote] = React.useState("");

  const handleSave = () => {
    if (!note.trim()) return;
    toast.success("Note added to the project.");
    setNote("");
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button />}>
        <Plus /> Add note
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 space-y-3">
        <div className="space-y-1">
          <Label htmlFor="project-note" className="text-sm font-semibold">
            Add Note
          </Label>
          <p className="text-xs text-muted-foreground">
            Visible to everyone on this project.
          </p>
        </div>
        <Textarea
          id="project-note"
          placeholder="Write a quick note..."
          className="min-h-24 resize-none"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button size="sm" onClick={handleSave} disabled={!note.trim()}>
            Save Note
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

const TASK_STATUS_DOT: Record<ProjectDetailTask["status"], string> = {
  "In review": "bg-amber-500",
  "In progress": "bg-sky-500",
  "To do": "bg-muted-foreground/50",
  Done: "bg-emerald-500",
};

function renderFileBadge(kind: ProjectDetailFile["kind"]) {
  switch (kind) {
    case "spreadsheet":
      return (
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-green-500/10 text-green-600">
          <FileSpreadsheet className="size-4.5" />
        </div>
      );
    case "doc":
      return (
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600">
          <FileText className="size-4.5" />
        </div>
      );
    case "image":
      return (
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600">
          <ImageIcon className="size-4.5" />
        </div>
      );
    case "video":
      return (
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-600">
          <Video className="size-4.5" />
        </div>
      );
    case "pdf":
      return (
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600">
          <FileText className="size-4.5" />
        </div>
      );
  }
}

export function ProjectDetailView() {
  const [activeTab, setActiveTab] = React.useState("overview");
  const [checkedTasks, setCheckedTasks] = React.useState<
    Record<string, boolean>
  >({});

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="space-y-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex gap-4">
              <div className="hidden size-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:flex">
                <TrendingUp className="size-6" />
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium text-foreground">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    On track
                  </span>
                  <span>23 days to deadline</span>
                  <span aria-hidden="true">·</span>
                  <span>Started Oct 27, 2026</span>
                </div>
                <h1 className="text-lg font-semibold tracking-tight">
                  SaaS Blog Growth
                </h1>
                <p className="max-w-2xl text-sm text-muted-foreground">
                  Acme Cloud. Quadruple organic traffic via a 24-piece content
                  engine. Targeting non-brand keywords with high commercial
                  intent.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <SharePopover />
              <AddNotePopover />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Project progress · 16 of 24 tasks done
              </span>
              <span className="font-semibold">68%</span>
            </div>
            <Progress value={68} />
          </div>
        </CardContent>
      </Card>

      <Tabs
        value={activeTab}
        onValueChange={(val) => {
          if (val) setActiveTab(String(val));
        }}
        className="gap-4"
      >
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="tasks">
            Tasks{" "}
            <span className="text-xs text-muted-foreground tabular-nums">
              24
            </span>
          </TabsTrigger>
          <TabsTrigger value="files">
            Files{" "}
            <span className="text-xs text-muted-foreground tabular-nums">
              18
            </span>
          </TabsTrigger>
          <TabsTrigger value="brief">Brief</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid items-start gap-4 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-1.5">
                    About this project
                    <Info className="size-3.5 text-muted-foreground" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Acme Cloud is a SaaS HR-tech platform. They wanted to 4x
                    organic traffic to their blog within 6 months by attacking
                    high-intent commercial keywords their competitors were
                    ignoring. We are running a 24-article content engine plus
                    targeted SEO refreshes on existing top performers.
                  </p>
                  <div className="mt-2 divide-y">
                    {PM_DETAIL_MILESTONES.map((m) => (
                      <div
                        key={m.title}
                        className="flex items-center gap-3 py-3 last:pb-0"
                      >
                        {m.completed ? (
                          <CircleCheck className="size-4.5 shrink-0 text-green-600" />
                        ) : (
                          <Circle className="text-muted-foreground/40 size-4.5 shrink-0" />
                        )}
                        <span className="text-sm font-medium">{m.title}</span>
                        <span className="ms-auto shrink-0 text-sm text-muted-foreground">
                          {m.progress}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
                    <div>
                      <div className="font-display text-2xl lg:text-3xl">
                        24
                        <span className="text-base font-normal text-muted-foreground">
                          /35
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Tasks · 16 done
                      </p>
                    </div>
                    <div>
                      <div className="font-display text-2xl lg:text-3xl">
                        23
                        <span className="text-base font-normal text-muted-foreground">
                          d
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Until Dec 17
                      </p>
                    </div>
                    <div>
                      <div className="font-display text-2xl lg:text-3xl">
                        $11k
                        <span className="text-base font-normal text-muted-foreground">
                          /24k
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Budget · 45% used
                      </p>
                    </div>
                    <div>
                      <div className="font-display flex items-center gap-1.5 text-2xl lg:text-3xl">
                        2.3x
                        <TrendingUp className="size-5 text-emerald-500" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Traffic vs baseline
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-baseline gap-2">
                    Recent Tasks
                    <span className="text-xs font-normal text-muted-foreground">
                      5 of 24 · 8 due this week
                    </span>
                  </CardTitle>
                  <CardAction className="flex items-center gap-2 @max-md/card:w-full">
                    <Button
                      variant="outline"
                      onClick={() => setActiveTab("tasks")}
                    >
                      View all
                    </Button>
                    <Button
                      onClick={() => toast.info("New task composer opened.")}
                    >
                      <Plus /> New
                    </Button>
                  </CardAction>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y">
                    {PM_DETAIL_TASKS.slice(0, 5).map((task) => {
                      const isDone = Boolean(checkedTasks[task.title]);
                      const effectiveStatus = isDone ? "Done" : task.status;
                      return (
                        <div
                          key={task.title}
                          className="flex items-center gap-3 px-(--card-spacing) py-3"
                        >
                          <Checkbox
                            checked={isDone}
                            onCheckedChange={(checked) =>
                              setCheckedTasks((prev) => ({
                                ...prev,
                                [task.title]: Boolean(checked),
                              }))
                            }
                            aria-label={`Mark ${task.title} as done`}
                          />
                          <div className="min-w-0">
                            <div
                              className={cn(
                                "truncate text-sm font-medium",
                                isDone && "text-muted-foreground line-through"
                              )}
                            >
                              {task.title}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {task.tag} · {task.dueLabel}
                            </div>
                          </div>
                          <span className="ms-auto inline-flex shrink-0 items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap">
                            <span
                              className={cn(
                                "size-1.5 rounded-full",
                                TASK_STATUS_DOT[effectiveStatus]
                              )}
                            />
                            {effectiveStatus}
                          </span>
                          <Avatar className="size-7 shrink-0">
                            <AvatarImage
                              src={task.assigneeAvatar}
                              alt={task.assignee}
                            />
                            <AvatarFallback className="text-xs">
                              {task.assignee.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-baseline gap-2">
                    Team
                    <span className="text-xs font-normal text-muted-foreground">
                      4 members
                    </span>
                  </CardTitle>
                  <CardAction>
                    <Button
                      variant="outline"
                      onClick={() => toast.info("Team member dialog opened.")}
                    >
                      <Plus /> Add
                    </Button>
                  </CardAction>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y">
                    {PM_DETAIL_TEAM.map((member) => (
                      <div
                        key={member.name}
                        className="flex items-center gap-3 px-(--card-spacing) py-3"
                      >
                        <Avatar className="size-9">
                          <AvatarImage src={member.avatar} alt={member.name} />
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">
                            {member.name}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {member.role}
                          </div>
                        </div>
                        <span className="ms-auto text-sm text-muted-foreground">
                          {member.allocation}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Project Info</CardTitle>
                </CardHeader>
                <CardContent className="px-0">
                  <dl className="divide-y">
                    {PM_DETAIL_INFO.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between px-4 py-3 text-sm first:pt-0 last:pb-0"
                      >
                        <dt className="text-muted-foreground">{row.label}</dt>
                        <dd>
                          {row.label === "Client" ? (
                            <Badge variant="secondary">{row.value}</Badge>
                          ) : (
                            <span className="font-medium">{row.value}</span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="tasks">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-baseline gap-2">
                Tasks
                <span className="text-xs font-normal text-muted-foreground">
                  24 total · 16 done
                </span>
              </CardTitle>
              <CardAction>
                <Button onClick={() => toast.info("New task composer opened.")}>
                  <Plus /> New Task
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col p-0 [&_[data-slot=table-container]]:flex-1">
              <Table className="min-w-[640px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
                <TableHeader>
                  <TableRow>
                    <TableHead>Task</TableHead>
                    <TableHead className="w-32">Status</TableHead>
                    <TableHead className="w-44">Assignee</TableHead>
                    <TableHead className="w-28 text-end">Due Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {PM_DETAIL_TASKS.map((task) => (
                    <TableRow key={task.title}>
                      <TableCell>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">
                            {task.title}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {task.tag}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap">
                          <span
                            className={cn(
                              "size-1.5 rounded-full",
                              TASK_STATUS_DOT[task.status]
                            )}
                          />
                          {task.status}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="size-6">
                            <AvatarImage
                              src={task.assigneeAvatar}
                              alt={task.assignee}
                            />
                            <AvatarFallback>
                              {task.assignee.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm whitespace-nowrap">
                            {task.assignee}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-end text-sm whitespace-nowrap text-muted-foreground">
                        {task.dueDate}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="files">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-baseline gap-2">
                Files
                <span className="text-xs font-normal text-muted-foreground">
                  18 files · 246 MB
                </span>
              </CardTitle>
              <CardAction>
                <Button onClick={() => toast.info("Upload file modal opened.")}>
                  <Upload /> Upload
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent className="flex-1 p-0">
              <div className="divide-y">
                {PM_DETAIL_FILES.map((file) => (
                  <div
                    key={file.name}
                    className="flex items-center gap-3 px-(--card-spacing) py-3"
                  >
                    {renderFileBadge(file.kind)}
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium">
                        {file.name}
                      </div>
                      <div className="truncate text-xs text-muted-foreground">
                        {file.meta}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="ms-auto shrink-0"
                      aria-label={`Download ${file.name}`}
                      onClick={() =>
                        toast.success(`Downloading ${file.name}...`)
                      }
                    >
                      <Download />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="brief">
          <Card className="max-w-3xl">
            <CardHeader>
              <CardTitle>Project Brief</CardTitle>
              <CardAction>
                <span className="text-sm text-muted-foreground">
                  Last updated Nov 12, 2026
                </span>
              </CardAction>
            </CardHeader>
            <CardContent className="flex-1 space-y-6">
              <div className="space-y-2">
                <h3 className="text-sm font-semibold">Objective</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Quadruple organic traffic to the Acme Cloud blog within 6
                  months by building a content engine around high-intent
                  commercial keywords that competitors are ignoring. The blog
                  should become a reliable pipeline source, not just a traffic
                  channel.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-semibold">Target Audience</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  HR managers and people-ops leads at companies with 50 to 500
                  employees who are actively evaluating HR software. They search
                  with clear buying intent, compare tools, and read practical
                  guides before shortlisting vendors.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-semibold">Deliverables</h3>
                <ul className="space-y-2">
                  {PM_DETAIL_DELIVERABLES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-semibold">Success Metrics</h3>
                <ul className="space-y-2">
                  {PM_DETAIL_SUCCESS_METRICS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline">
          <Card className="max-w-3xl">
            <CardHeader>
              <CardTitle>Timeline</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-border">
                {PM_DETAIL_TIMELINE.map((milestone) => {
                  const dotClass =
                    milestone.status === "Completed"
                      ? "bg-green-500"
                      : milestone.status === "In progress"
                        ? "bg-primary"
                        : "bg-muted-foreground/30";
                  const badgeVariant =
                    milestone.status === "Completed"
                      ? "success"
                      : milestone.status === "In progress"
                        ? "info"
                        : "outline";

                  return (
                    <div
                      key={milestone.title}
                      className="relative flex gap-4 ps-8"
                    >
                      <span
                        className={cn(
                          "absolute top-1.5 left-0 size-[11px] rounded-full ring-4 ring-background",
                          dotClass
                        )}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium">
                            {milestone.title}
                          </span>
                          <Badge variant={badgeVariant}>
                            {milestone.status}
                          </Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {milestone.description}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {milestone.date}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card className="max-w-3xl">
            <CardHeader>
              <CardTitle>Activity</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 px-0">
              <div className="divide-y">
                {PM_DETAIL_ACTIVITY.map((entry, idx) => (
                  <div
                    key={`${entry.actor}-${idx}`}
                    className="flex items-center gap-3 px-4 py-3 first:pt-0 last:pb-0"
                  >
                    <Avatar className="size-8 shrink-0">
                      <AvatarImage src={entry.avatar} alt={entry.actor} />
                      <AvatarFallback>{entry.actor.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <p className="min-w-0 text-sm">
                      <span className="font-medium">{entry.actor}</span>{" "}
                      <span className="text-muted-foreground">
                        {entry.action}
                      </span>
                    </p>
                    <span className="ms-auto shrink-0 text-xs text-muted-foreground">
                      {entry.time}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
