import * as React from "react";
import {
  Clock,
  FileText,
  Mail,
  Send,
  Sheet as SheetIcon,
  Sparkles,
  Timer,
  Webhook,
} from "lucide-react";
import type { Edge, Node } from "@xyflow/react";
import { cn } from "@/lib/utils";

export type StepField =
  | { key: string; type: "connection"; label: string; account: string }
  | {
      key: string;
      type: "text";
      label: string;
      default: string;
      mono?: boolean;
      prefix?: string;
      suffix?: string;
      inputMode?: "numeric" | "text";
    }
  | { key: string; type: "textarea"; label: string; default: string }
  | {
      key: string;
      type: "segmented";
      label: string;
      options: string[];
      default: string;
    }
  | {
      key: string;
      type: "switch";
      label: string;
      description?: string;
      default: boolean;
    };

export interface StepDefinition {
  kind: string;
  name: string;
  description: string;
  group: "trigger" | "action";
  bg: string;
  label?: string;
  Icon?: React.ComponentType<{ className?: string }>;
  hint?: string;
  fields: StepField[];
  summary?: (values: Record<string, string | boolean>) => string;
}

export interface WorkflowNodeData extends Record<string, unknown> {
  kind: string;
  values: Record<string, string | boolean>;
  title?: string;
  continueOnError?: boolean;
  retries?: string;
  run?: "running" | "success";
}

export type WorkflowNode = Node<WorkflowNodeData, "step">;
export type WorkflowEdge = Edge;

function SlackIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("fill-current", className)}
      aria-hidden="true"
    >
      <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zm1.271 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zm0 1.271a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zm10.122 2.521a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zm-1.268 0a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zm-2.523 10.122a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zm0-1.268a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />
    </svg>
  );
}

const stripeFields = (eventName: string): StepField[] => [
  { key: "connection", type: "connection", label: "Account", account: "Acme Store (live)" },
  { key: "event", type: "text", label: "Event", default: eventName, mono: true },
  {
    key: "currency",
    type: "segmented",
    label: "Currency",
    options: ["USD", "EUR", "GBP"],
    default: "USD",
  },
  {
    key: "minAmount",
    type: "text",
    label: "Minimum amount",
    default: "200",
    prefix: "$",
    inputMode: "numeric",
  },
  {
    key: "liveMode",
    type: "switch",
    label: "Live mode",
    description: "Only fire for real payments, not test mode.",
    default: true,
  },
];

export const STEP_CATALOG: StepDefinition[] = [
  {
    kind: "stripe-payment",
    name: "Stripe",
    description: "Payment succeeded",
    group: "trigger",
    bg: "bg-violet-500",
    label: "S",
    hint: "Fires when a customer completes a purchase.",
    fields: stripeFields("payment_intent.succeeded"),
    summary: (values) => `${values.currency} ${values.minAmount || 0}+ payments`,
  },
  {
    kind: "stripe-checkout",
    name: "Stripe",
    description: "Checkout completed",
    group: "trigger",
    bg: "bg-violet-500",
    label: "S",
    hint: "Fires when a Checkout session is paid.",
    fields: stripeFields("checkout.session.completed"),
    summary: (values) => `${values.currency} ${values.minAmount || 0}+ checkouts`,
  },
  {
    kind: "webhook",
    name: "Webhook",
    description: "Receive incoming webhook",
    group: "trigger",
    bg: "bg-orange-500",
    Icon: Webhook,
    hint: "Fires when your endpoint receives a request.",
    fields: [
      {
        key: "url",
        type: "text",
        label: "Endpoint URL",
        default: "https://hooks.acme.dev/wf/8f3k2",
        mono: true,
      },
      {
        key: "method",
        type: "segmented",
        label: "Method",
        options: ["POST", "PUT", "GET"],
        default: "POST",
      },
      { key: "verify", type: "switch", label: "Verify signature", default: true },
    ],
    summary: (values) => `${values.method} requests`,
  },
  {
    kind: "schedule",
    name: "Schedule",
    description: "Run on a schedule",
    group: "trigger",
    bg: "bg-blue-500",
    Icon: Clock,
    hint: "Fires at a fixed interval.",
    fields: [
      {
        key: "every",
        type: "segmented",
        label: "Repeat",
        options: ["Hourly", "Daily", "Weekly"],
        default: "Daily",
      },
      { key: "time", type: "text", label: "Time", default: "09:00", mono: true },
      { key: "timezone", type: "text", label: "Time zone", default: "UTC" },
    ],
    summary: (values) =>
      values.every === "Hourly" ? "Every hour" : `${values.every} at ${values.time}`,
  },
  {
    kind: "form",
    name: "Form",
    description: "New form submission",
    group: "trigger",
    bg: "bg-blue-600",
    Icon: FileText,
    hint: "Fires when someone submits the form.",
    fields: [
      { key: "form", type: "text", label: "Form", default: "Contact sales" },
      { key: "spam", type: "switch", label: "Skip spam submissions", default: true },
    ],
    summary: (values) => `Submissions to ${values.form}`,
  },
  {
    kind: "email-received",
    name: "Email",
    description: "New email received",
    group: "trigger",
    bg: "bg-sky-500",
    Icon: Mail,
    hint: "Fires when a matching email arrives.",
    fields: [
      { key: "connection", type: "connection", label: "Inbox", account: "orders@acme.com" },
      { key: "from", type: "text", label: "From contains", default: "@stripe.com" },
      { key: "attachments", type: "switch", label: "Only with attachments", default: false },
    ],
    summary: (values) => `From ${values.from || "anyone"}`,
  },
  {
    kind: "sheets",
    name: "Google Sheets",
    description: "Add row",
    group: "action",
    bg: "bg-green-600",
    Icon: SheetIcon,
    fields: [
      { key: "connection", type: "connection", label: "Account", account: "ops@acme.com" },
      { key: "spreadsheet", type: "text", label: "Spreadsheet", default: "Orders 2026" },
      { key: "sheet", type: "text", label: "Sheet", default: "November" },
      { key: "row", type: "text", label: "Row data", default: "{{trigger.data}}", mono: true },
    ],
    summary: (values) => `Add row to ${values.spreadsheet}`,
  },
  {
    kind: "chatgpt",
    name: "ChatGPT",
    description: "Analyze and generate output",
    group: "action",
    bg: "bg-emerald-600",
    Icon: Sparkles,
    fields: [
      { key: "connection", type: "connection", label: "Account", account: "OpenAI · Acme" },
      {
        key: "model",
        type: "segmented",
        label: "Model",
        options: ["gpt-4o", "gpt-4o-mini"],
        default: "gpt-4o-mini",
      },
      {
        key: "prompt",
        type: "textarea",
        label: "Prompt",
        default: "Summarize this order in two sentences and flag anything unusual.",
      },
      {
        key: "maxTokens",
        type: "text",
        label: "Max tokens",
        default: "512",
        mono: true,
        inputMode: "numeric",
      },
    ],
    summary: (values) => `Summarize with ${values.model}`,
  },
  {
    kind: "email-send",
    name: "Email",
    description: "Send email",
    group: "action",
    bg: "bg-red-500",
    Icon: Send,
    fields: [
      { key: "to", type: "text", label: "To", default: "{{customer.email}}", mono: true },
      { key: "subject", type: "text", label: "Subject", default: "Your order receipt" },
      { key: "template", type: "text", label: "Template", default: "Order confirmation" },
    ],
    summary: (values) => `Send “${values.subject}”`,
  },
  {
    kind: "slack",
    name: "Slack",
    description: "Send message",
    group: "action",
    bg: "bg-[#4A154B]",
    Icon: SlackIcon,
    fields: [
      { key: "connection", type: "connection", label: "Workspace", account: "acme.slack.com" },
      { key: "channel", type: "text", label: "Channel", default: "#orders" },
      {
        key: "message",
        type: "textarea",
        label: "Message",
        default: "New payment received: {{trigger.amount}}",
      },
    ],
    summary: (values) => `Post to ${values.channel}`,
  },
  {
    kind: "hubspot",
    name: "HubSpot",
    description: "Create or update contact",
    group: "action",
    bg: "bg-orange-600",
    label: "HS",
    fields: [
      { key: "connection", type: "connection", label: "Account", account: "Acme CRM" },
      { key: "email", type: "text", label: "Contact email", default: "{{customer.email}}", mono: true },
      {
        key: "lifecycle",
        type: "segmented",
        label: "Lifecycle stage",
        options: ["Lead", "Customer"],
        default: "Customer",
      },
    ],
    summary: (values) => `Upsert ${String(values.lifecycle).toLowerCase()}`,
  },
  {
    kind: "delay",
    name: "Delay",
    description: "Wait before continuing",
    group: "action",
    bg: "bg-purple-600",
    Icon: Timer,
    fields: [
      {
        key: "amount",
        type: "text",
        label: "Wait for",
        default: "15",
        inputMode: "numeric",
        suffix: "minutes",
      },
    ],
    summary: (values) => `Wait ${values.amount} min`,
  },
];

export const STEP_BY_KIND: Record<string, StepDefinition> = Object.fromEntries(
  STEP_CATALOG.map((item) => [item.kind, item])
);

export function createNodeData(kind: string): WorkflowNodeData {
  const def = STEP_BY_KIND[kind];
  const values: Record<string, string | boolean> = {};
  if (def) {
    for (const field of def.fields) {
      if (field.type !== "connection") {
        values[field.key] = field.default;
      }
    }
  }
  return { kind, values };
}

export const DEFAULT_EDGE_STYLE: React.CSSProperties = {
  stroke: "var(--border)",
  strokeWidth: 1.5,
};

export const INITIAL_NODES: WorkflowNode[] = [
  { id: "stripe", type: "step", position: { x: 0, y: 0 }, data: createNodeData("stripe-payment") },
  { id: "sheets", type: "step", position: { x: 0, y: 168 }, data: createNodeData("sheets") },
  { id: "chatgpt", type: "step", position: { x: 320, y: 168 }, data: createNodeData("chatgpt") },
  { id: "email", type: "step", position: { x: 0, y: 292 }, data: createNodeData("email-send") },
  { id: "slack", type: "step", position: { x: 0, y: 416 }, data: createNodeData("slack") },
];

export const INITIAL_EDGES: WorkflowEdge[] = [
  { id: "e1", source: "stripe", sourceHandle: "bottom", target: "sheets", targetHandle: "top", type: "button", style: DEFAULT_EDGE_STYLE },
  { id: "e2", source: "sheets", sourceHandle: "right", target: "chatgpt", targetHandle: "left", type: "button", style: DEFAULT_EDGE_STYLE },
  { id: "e3", source: "sheets", sourceHandle: "bottom", target: "email", targetHandle: "top", type: "button", style: DEFAULT_EDGE_STYLE },
  { id: "e4", source: "email", sourceHandle: "bottom", target: "slack", targetHandle: "top", type: "button", style: DEFAULT_EDGE_STYLE },
];

export const WORKFLOW_DRAG_MIME = "application/x-workflow-node";

export function StepBadge({
  def,
  size = "md",
}: {
  def: StepDefinition;
  size?: "sm" | "md";
}) {
  const Icon = def.Icon;
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-md font-semibold text-white",
        size === "sm" ? "size-7 text-[10px]" : "size-8 text-xs",
        def.bg
      )}
    >
      {Icon ? <Icon className="size-3.5" /> : def.label}
    </span>
  );
}
