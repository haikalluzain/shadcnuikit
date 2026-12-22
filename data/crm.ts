export interface LeadSourceItem {
  source: "call" | "social" | "email" | "others";
  label: string;
  leads: number;
  fill: string;
}

export const CRM_LEAD_SOURCES: LeadSourceItem[] = [
  { source: "call", label: "Call", leads: 287, fill: "var(--color-call)" },
  { source: "social", label: "Social", leads: 275, fill: "var(--color-social)" },
  { source: "email", label: "Email", leads: 200, fill: "var(--color-email)" },
  { source: "others", label: "Others", leads: 173, fill: "var(--color-others)" },
];

export type CrmTaskPriority = "high" | "medium" | "low";

export interface CrmTaskItem {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  dueDate: string;
  priority: CrmTaskPriority;
}

export const CRM_INITIAL_TASKS: CrmTaskItem[] = [
  {
    id: "1",
    title: "Follow up with Acme Inc.",
    description: "Send proposal and schedule meeting",
    completed: false,
    dueDate: "Today",
    priority: "high",
  },
  {
    id: "2",
    title: "Prepare quarterly report",
    description: "Compile sales data and forecasts",
    completed: false,
    dueDate: "Tomorrow",
    priority: "medium",
  },
  {
    id: "3",
    title: "Update customer profiles",
    description: "Verify contact information and preferences",
    completed: true,
    dueDate: "Oct 15",
    priority: "low",
  },
  {
    id: "4",
    title: "Renew Globex contract",
    description: "Review pricing and send the renewal draft",
    completed: false,
    dueDate: "Nov 28",
    priority: "medium",
  },
];

export interface PipelineStageItem {
  id: string;
  name: string;
  count: number;
  value: number;
  color: string;
}

export const CRM_PIPELINE_STAGES: PipelineStageItem[] = [
  {
    id: "lead",
    name: "Lead",
    count: 235,
    value: 420500,
    color: "bg-[var(--chart-1)]",
  },
  {
    id: "qualified",
    name: "Qualified",
    count: 146,
    value: 267800,
    color: "bg-[var(--chart-2)]",
  },
  {
    id: "proposal",
    name: "Proposal",
    count: 84,
    value: 192400,
    color: "bg-[var(--chart-3)]",
  },
  {
    id: "negotiation",
    name: "Negotiation",
    count: 52,
    value: 129600,
    color: "bg-[var(--chart-4)]",
  },
  {
    id: "closed",
    name: "Closed Won",
    count: 36,
    value: 87200,
    color: "bg-[var(--chart-5)]",
  },
];

export type LeadStatus = "success" | "processing" | "pending" | "failed";

export interface CrmLeadRecord {
  id: string;
  name: string;
  email: string;
  company: string;
  source: "Website" | "Referral" | "LinkedIn" | "Ads";
  amount: number;
  status: LeadStatus;
  createdAt: string;
}

export const CRM_LEADS: CrmLeadRecord[] = [
  {
    id: "m5gr84i9",
    name: "Kenneth Thompson",
    email: "ken99@yahoo.com",
    company: "Northwind Traders",
    source: "Website",
    amount: 316,
    status: "success",
    createdAt: "Aug 19, 2026",
  },
  {
    id: "3u1reuv4",
    name: "Abraham Lincoln",
    email: "abe45@gmail.com",
    company: "Fabrikam Inc.",
    source: "Referral",
    amount: 242,
    status: "success",
    createdAt: "Aug 17, 2026",
  },
  {
    id: "derv1ws0",
    name: "Monserrat Rodriguez",
    email: "monserrat44@gmail.com",
    company: "Contoso Ltd.",
    source: "LinkedIn",
    amount: 837,
    status: "processing",
    createdAt: "Aug 15, 2026",
  },
  {
    id: "5kma53ae",
    name: "Silas Johnson",
    email: "silas22@gmail.com",
    company: "Adventure Works",
    source: "Ads",
    amount: 874,
    status: "success",
    createdAt: "Aug 12, 2026",
  },
  {
    id: "bhqecj4p",
    name: "Carmella DeVito",
    email: "carmella@hotmail.com",
    company: "Tailspin Toys",
    source: "Website",
    amount: 721,
    status: "failed",
    createdAt: "Aug 10, 2026",
  },
  {
    id: "x8dk2mq1",
    name: "Maria Garcia",
    email: "maria@gmail.com",
    company: "Wide World Importers",
    source: "Referral",
    amount: 529,
    status: "pending",
    createdAt: "Aug 8, 2026",
  },
  {
    id: "p3nv7rt5",
    name: "James Wilson",
    email: "james34@outlook.com",
    company: "Proseware Inc.",
    source: "LinkedIn",
    amount: 438,
    status: "processing",
    createdAt: "Aug 5, 2026",
  },
];

export interface TopSalesRepItem {
  id: string;
  name: string;
  initials: string;
  revenue: number;
  deals: number;
}

export const CRM_TOP_SALES_REPS: TopSalesRepItem[] = [
  { id: "1", name: "Olivia Martin", initials: "OM", revenue: 98400, deals: 42 },
  { id: "2", name: "Jackson Lee", initials: "JL", revenue: 86200, deals: 37 },
  { id: "3", name: "Isabella Nguyen", initials: "IN", revenue: 74900, deals: 33 },
  { id: "4", name: "William Kim", initials: "WK", revenue: 61300, deals: 28 },
  { id: "5", name: "Sofia Davis", initials: "SD", revenue: 52800, deals: 24 },
  { id: "6", name: "Noah Patel", initials: "NP", revenue: 41600, deals: 19 },
  { id: "7", name: "Emma Rossi", initials: "ER", revenue: 35200, deals: 16 },
  { id: "8", name: "Lucas Brown", initials: "LB", revenue: 27900, deals: 12 },
];
