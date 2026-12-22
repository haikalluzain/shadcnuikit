export interface PmKpiCard {
  id: string;
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: "dollar-sign" | "briefcase" | "award" | "file-clock";
}

export interface PmOverviewPoint {
  date: string;
  completed: number;
  started: number;
}

export interface PmTeamHero {
  initials: string;
  name: string;
  avatar: string;
}

export interface PmReminderItem {
  id: number;
  priority: "low" | "medium" | "high";
  date: string;
  time: string;
  text: string;
  category: string;
  completed: boolean;
}

export interface PmYearAchievement {
  year: string;
  projects: number;
  chartVar: string;
}

export interface PmEfficiencyMonth {
  month: string;
  label: string;
  visitors: number;
}

export type RecentProjectStatus = "active" | "pending" | "completed" | "cancel";

export interface RecentProjectRecord {
  id: number;
  name: string;
  client: { avatar: string; name: string };
  date: string;
  deadline: string;
  status: RecentProjectStatus;
  progress: number;
}

export type ReportProjectStatus =
  | "active"
  | "completed"
  | "on-hold"
  | "cancelled";

export interface ProjectReportRecord {
  id: string;
  name: string;
  client: string;
  status: ReportProjectStatus;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  progress: number;
  manager: string;
}

export interface ProjectListItem {
  id: number;
  title: string;
  subtitle: string;
  progress: number;
  timeLeft: string;
  date: string;
  color: string;
  progressColor: string;
  badgeColor: string;
  team: Array<{ id: number; name: string; avatar: string }>;
}

export interface ProjectDetailTask {
  title: string;
  tag: string;
  status: "In review" | "In progress" | "To do" | "Done";
  assignee: string;
  assigneeAvatar: string;
  dueDate: string;
  dueLabel: string;
}

export interface ProjectDetailFile {
  name: string;
  meta: string;
  kind: "spreadsheet" | "doc" | "image" | "video" | "pdf";
}

export interface ProjectDetailMilestone {
  title: string;
  status: "Completed" | "In progress" | "Upcoming";
  description: string;
  date: string;
}

export interface ProjectDetailActivity {
  actor: string;
  avatar: string;
  action: string;
  time: string;
}

export const PM_KPI_CARDS: PmKpiCard[] = [
  {
    id: "revenue",
    label: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1%",
    positive: true,
    icon: "dollar-sign",
  },
  {
    id: "active-projects",
    label: "Active Projects",
    value: "1,423",
    change: "+5.02%",
    positive: true,
    icon: "briefcase",
  },
  {
    id: "new-leads",
    label: "New Leads",
    value: "3,500",
    change: "-3.58%",
    positive: false,
    icon: "award",
  },
  {
    id: "time-spent",
    label: "Time Spent",
    value: "168h 40m",
    change: "-3.58%",
    positive: false,
    icon: "file-clock",
  },
];

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const PM_OVERVIEW_SERIES: PmOverviewPoint[] = Array.from(
  { length: 90 },
  (_, idx) => {
    const dt = new Date(Date.UTC(2026, 7, 27 + idx));
    return {
      date: `${SHORT_MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}`,
      completed: Math.round(
        220 + 70 * Math.sin(idx / 9) + 25 * Math.sin(idx / 3.3) + 0.8 * idx
      ),
      started: Math.round(
        150 + 45 * Math.sin(idx / 11 + 1) + 15 * Math.cos(idx / 4)
      ),
    };
  }
);

export const PM_TEAM_HEROES: PmTeamHero[] = [
  { initials: "ES", name: "Emma Smith", avatar: "/avatars/hally.jpg" },
  { initials: "OJ", name: "Olivia Johnson", avatar: "/avatars/sofia.jpg" },
  { initials: "AB", name: "Ava Brown", avatar: "/avatars/hally.jpg" },
  { initials: "ST", name: "Sophia Taylor", avatar: "/avatars/sofia.jpg" },
  { initials: "IA", name: "Isabella Anderson", avatar: "/avatars/toby.jpg" },
  { initials: "MT", name: "Mia Thomas", avatar: "/avatars/jackson.jpg" },
];

export const PM_TEAM_STATS = [
  { label: "Avg. client rating", value: "7.8 / 10" },
  { label: "Avg. quotes", value: "730" },
  { label: "Avg. agent earnings", value: "$2,309" },
];

export const PM_INITIAL_REMINDERS: PmReminderItem[] = [
  {
    id: 1,
    priority: "low",
    date: "Today",
    time: "12:30",
    text: "Create a design training for beginners.",
    category: "Design Education",
    completed: false,
  },
  {
    id: 2,
    priority: "medium",
    date: "Today",
    time: "10:00",
    text: "Have a meeting with the new design team.",
    category: "Meeting",
    completed: true,
  },
  {
    id: 3,
    priority: "high",
    date: "Tomorrow",
    time: "16:30",
    text: "Respond to customer support emails.",
    category: "Customer Support",
    completed: false,
  },
  {
    id: 4,
    priority: "medium",
    date: "Thu",
    time: "11:00",
    text: "Review the Q4 project budget with finance.",
    category: "Planning",
    completed: false,
  },
  {
    id: 5,
    priority: "low",
    date: "Fri",
    time: "15:00",
    text: "Share sprint retrospective notes with the team.",
    category: "Team",
    completed: false,
  },
  {
    id: 6,
    priority: "high",
    date: "Mon",
    time: "09:30",
    text: "Approve onboarding screens for HR portal.",
    category: "Design Review",
    completed: false,
  },
  {
    id: 7,
    priority: "medium",
    date: "Mon",
    time: "14:00",
    text: "Prepare quarterly client roadmap deck.",
    category: "Client",
    completed: false,
  },
  {
    id: 8,
    priority: "low",
    date: "Tue",
    time: "11:15",
    text: "Audit accessibility contrast on mobile flows.",
    category: "Design Education",
    completed: false,
  },
  {
    id: 9,
    priority: "high",
    date: "Wed",
    time: "10:30",
    text: "Finalize contract renewal with Acme Cloud.",
    category: "Client",
    completed: false,
  },
  {
    id: 10,
    priority: "medium",
    date: "Wed",
    time: "16:00",
    text: "Check API latency alerts with backend lead.",
    category: "Work",
    completed: false,
  },
  {
    id: 11,
    priority: "low",
    date: "Thu",
    time: "13:00",
    text: "Update component tokens in Figma library.",
    category: "Design",
    completed: false,
  },
  {
    id: 12,
    priority: "medium",
    date: "Fri",
    time: "09:00",
    text: "Verify billing export calculations for October.",
    category: "Planning",
    completed: false,
  },
  {
    id: 13,
    priority: "low",
    date: "Fri",
    time: "17:00",
    text: "Archive completed Q3 design milestones.",
    category: "Personal",
    completed: false,
  },
];

export const PM_ACHIEVEMENTS: PmYearAchievement[] = [
  { year: "2024", projects: 57, chartVar: "var(--chart-1)" },
  { year: "2023", projects: 29, chartVar: "var(--chart-2)" },
  { year: "2022", projects: 35, chartVar: "var(--chart-3)" },
  { year: "2021", projects: 41, chartVar: "var(--chart-4)" },
];

export const PM_EFFICIENCY_MONTHS: PmEfficiencyMonth[] = [
  { month: "january", label: "January", visitors: 186 },
  { month: "february", label: "February", visitors: 305 },
  { month: "march", label: "March", visitors: 237 },
  { month: "april", label: "April", visitors: 173 },
  { month: "may", label: "May", visitors: 209 },
];

export const PM_RECENT_PROJECTS: RecentProjectRecord[] = [
  {
    id: 1,
    name: "Product Development",
    client: { avatar: "/avatars/toby.jpg", name: "Kevin Heal" },
    date: "20/03/2024",
    deadline: "05/04/2024",
    status: "active",
    progress: 30,
  },
  {
    id: 2,
    name: "New Office Building",
    client: { avatar: "/avatars/hally.jpg", name: "Sarah Johnson" },
    date: "15/03/2024",
    deadline: "10/04/2024",
    status: "cancel",
    progress: 60,
  },
  {
    id: 3,
    name: "Mobile app design",
    client: { avatar: "/avatars/jackson.jpg", name: "Michael Chen" },
    date: "10/03/2024",
    deadline: "01/04/2024",
    status: "completed",
    progress: 100,
  },
  {
    id: 4,
    name: "Website & Blog",
    client: { avatar: "/avatars/sofia.jpg", name: "Emily Rodriguez" },
    date: "05/03/2024",
    deadline: "20/03/2024",
    status: "pending",
    progress: 50,
  },
  {
    id: 5,
    name: "Marketing Campaign",
    client: { avatar: "/avatars/toby.jpg", name: "David Wilson" },
    date: "01/03/2024",
    deadline: "15/04/2024",
    status: "active",
    progress: 45,
  },
  {
    id: 6,
    name: "E-commerce Platform",
    client: { avatar: "/avatars/hally.jpg", name: "Jessica Lee" },
    date: "25/02/2024",
    deadline: "10/05/2024",
    status: "pending",
    progress: 20,
  },
  {
    id: 7,
    name: "CRM Integration",
    client: { avatar: "/avatars/jackson.jpg", name: "Robert Brown" },
    date: "20/02/2024",
    deadline: "15/03/2024",
    status: "completed",
    progress: 100,
  },
  {
    id: 8,
    name: "Data Analytics Dashboard",
    client: { avatar: "/avatars/sofia.jpg", name: "Amanda Taylor" },
    date: "15/02/2024",
    deadline: "30/03/2024",
    status: "active",
    progress: 75,
  },
  {
    id: 9,
    name: "Mobile Payment System",
    client: { avatar: "/avatars/toby.jpg", name: "Thomas Garcia" },
    date: "10/02/2024",
    deadline: "25/03/2024",
    status: "cancel",
    progress: 35,
  },
  {
    id: 10,
    name: "AI Chatbot Development",
    client: { avatar: "/avatars/hally.jpg", name: "Olivia Martinez" },
    date: "05/02/2024",
    deadline: "20/04/2024",
    status: "active",
    progress: 60,
  },
  {
    id: 11,
    name: "Cloud Migration",
    client: { avatar: "/avatars/jackson.jpg", name: "William Clark" },
    date: "01/02/2024",
    deadline: "15/03/2024",
    status: "completed",
    progress: 95,
  },
  {
    id: 12,
    name: "Security Audit",
    client: { avatar: "/avatars/sofia.jpg", name: "Sophia Kim" },
    date: "25/01/2024",
    deadline: "10/03/2024",
    status: "pending",
    progress: 40,
  },
];

export const PM_REPORT_PROJECTS: ProjectReportRecord[] = [
  { id: "PRJ-001", name: "Website Redesign", client: "Acme Inc.", status: "active", startDate: "2026-09-17", endDate: "2026-12-31", budget: 12500, spent: 5200, progress: 42, manager: "John Smith" },
  { id: "PRJ-002", name: "Mobile App Development", client: "TechCorp", status: "active", startDate: "2026-10-04", endDate: "2027-02-15", budget: 35000, spent: 12800, progress: 36, manager: "Sarah Johnson" },
  { id: "PRJ-003", name: "Brand Identity", client: "GreenLife", status: "completed", startDate: "2026-07-13", endDate: "2026-09-22", budget: 8500, spent: 8500, progress: 100, manager: "Michael Brown" },
  { id: "PRJ-004", name: "E-commerce Platform", client: "Fashion Hub", status: "active", startDate: "2026-09-07", endDate: "2027-01-10", budget: 42000, spent: 18600, progress: 44, manager: "Emily Davis" },
  { id: "PRJ-005", name: "SEO Optimization", client: "Local Bistro", status: "on-hold", startDate: "2026-10-18", endDate: "2026-12-16", budget: 4500, spent: 1200, progress: 27, manager: "David Wilson" },
  { id: "PRJ-006", name: "Content Marketing", client: "EduTech", status: "active", startDate: "2026-09-22", endDate: "2027-03-22", budget: 18000, spent: 4500, progress: 25, manager: "Lisa Anderson" },
  { id: "PRJ-007", name: "CRM Implementation", client: "Global Services", status: "active", startDate: "2026-10-13", endDate: "2027-01-30", budget: 28000, spent: 9800, progress: 35, manager: "Robert Taylor" },
  { id: "PRJ-008", name: "Social Media Campaign", client: "FitLife Gym", status: "completed", startDate: "2026-08-03", endDate: "2026-10-31", budget: 7500, spent: 7500, progress: 100, manager: "Jennifer Martinez" },
  { id: "PRJ-009", name: "Product Launch", client: "Innovate Tech", status: "active", startDate: "2026-11-01", endDate: "2026-12-16", budget: 15000, spent: 3200, progress: 21, manager: "Thomas Clark" },
  { id: "PRJ-010", name: "Office Redesign", client: "Creative Studios", status: "on-hold", startDate: "2026-09-12", endDate: "2026-11-30", budget: 22000, spent: 8900, progress: 40, manager: "Amanda Lewis" },
  { id: "PRJ-011", name: "Data Migration", client: "Finance Pro", status: "active", startDate: "2026-10-23", endDate: "2026-12-11", budget: 9500, spent: 4200, progress: 44, manager: "Kevin White" },
  { id: "PRJ-012", name: "Security Audit", client: "SecureBank", status: "completed", startDate: "2026-09-07", endDate: "2026-10-18", budget: 12000, spent: 12000, progress: 100, manager: "Patricia Moore" },
  { id: "PRJ-013", name: "Video Production", client: "Media House", status: "active", startDate: "2026-10-18", endDate: "2027-01-01", budget: 18500, spent: 7200, progress: 39, manager: "James Wilson" },
  { id: "PRJ-014", name: "HR System Upgrade", client: "Corporate Inc.", status: "cancelled", startDate: "2026-09-12", endDate: "2026-12-11", budget: 14000, spent: 3500, progress: 25, manager: "Michelle Johnson" },
  { id: "PRJ-015", name: "Market Research", client: "New Ventures", status: "active", startDate: "2026-11-01", endDate: "2027-01-15", budget: 8500, spent: 2100, progress: 25, manager: "Daniel Brown" },
  { id: "PRJ-016", name: "Cloud Migration", client: "Tech Solutions", status: "active", startDate: "2026-10-13", endDate: "2027-03-02", budget: 32000, spent: 12800, progress: 40, manager: "Christopher Lee" },
  { id: "PRJ-017", name: "Training Program", client: "Education First", status: "on-hold", startDate: "2026-09-17", endDate: "2026-11-15", budget: 6500, spent: 2600, progress: 40, manager: "Jessica Taylor" },
  { id: "PRJ-018", name: "Annual Report Design", client: "Investment Group", status: "completed", startDate: "2026-08-17", endDate: "2026-10-31", budget: 9000, spent: 9000, progress: 100, manager: "Andrew Martin" },
  { id: "PRJ-019", name: "Customer Support Portal", client: "Service Pro", status: "active", startDate: "2026-10-04", endDate: "2027-01-15", budget: 16500, spent: 6800, progress: 41, manager: "Stephanie Garcia" },
  { id: "PRJ-020", name: "Inventory System", client: "Retail Chain", status: "active", startDate: "2026-09-22", endDate: "2026-12-31", budget: 21000, spent: 9450, progress: 45, manager: "Brian Wilson" },
  { id: "PRJ-021", name: "Loyalty Program App", client: "Coffee Roasters", status: "active", startDate: "2026-11-10", endDate: "2027-03-03", budget: 26500, spent: 8300, progress: 31, manager: "Rachel Adams" },
  { id: "PRJ-022", name: "Landing Page Revamp", client: "Startup Labs", status: "completed", startDate: "2026-09-04", endDate: "2026-10-13", budget: 5200, spent: 5200, progress: 100, manager: "Victor Nguyen" },
  { id: "PRJ-023", name: "Analytics Dashboard", client: "DataWorks", status: "active", startDate: "2026-10-28", endDate: "2027-02-20", budget: 30500, spent: 11200, progress: 37, manager: "Olivia Bennett" },
  { id: "PRJ-024", name: "Email Automation", client: "Growth Agency", status: "on-hold", startDate: "2026-10-08", endDate: "2026-12-26", budget: 7800, spent: 2900, progress: 34, manager: "Marcus Reed" },
  { id: "PRJ-025", name: "Payment Gateway Integration", client: "ShopEase", status: "active", startDate: "2026-11-05", endDate: "2027-01-30", budget: 19800, spent: 5400, progress: 28, manager: "Hannah Cole" },
  { id: "PRJ-026", name: "Accessibility Audit", client: "GovPortal", status: "completed", startDate: "2026-08-12", endDate: "2026-10-03", budget: 6800, spent: 6800, progress: 100, manager: "Peter Novak" },
  { id: "PRJ-027", name: "Warehouse Tracking", client: "LogiFreight", status: "cancelled", startDate: "2026-10-15", endDate: "2027-02-01", budget: 24000, spent: 6100, progress: 22, manager: "Elena Petrova" },
  { id: "PRJ-028", name: "Booking Engine Rewrite", client: "TravelNest", status: "active", startDate: "2026-11-15", endDate: "2027-04-17", budget: 46500, spent: 9800, progress: 18, manager: "Samuel Ortiz" },
  { id: "PRJ-029", name: "Design System Rollout", client: "FinServe", status: "on-hold", startDate: "2026-09-27", endDate: "2027-01-05", budget: 17200, spent: 7700, progress: 46, manager: "Grace Kim" },
  { id: "PRJ-030", name: "Chatbot Assistant", client: "SupportHub", status: "active", startDate: "2026-11-20", endDate: "2027-03-02", budget: 13400, spent: 2700, progress: 15, manager: "Noah Fischer" },
  { id: "PRJ-031", name: "Subscription Billing", client: "StreamBox", status: "active", startDate: "2026-11-25", endDate: "2027-03-12", budget: 27600, spent: 6900, progress: 24, manager: "Laura Sanders" },
  { id: "PRJ-032", name: "Onboarding Flow Redesign", client: "HR Cloud", status: "completed", startDate: "2026-07-23", endDate: "2026-09-17", budget: 9800, spent: 9800, progress: 100, manager: "Derek Holt" },
  { id: "PRJ-033", name: "Mobile Wallet", client: "PayQuick", status: "active", startDate: "2026-12-02", endDate: "2027-05-04", budget: 52000, spent: 8100, progress: 12, manager: "Priya Sharma" },
  { id: "PRJ-034", name: "Knowledge Base Portal", client: "HelpDesk Pro", status: "on-hold", startDate: "2026-10-21", endDate: "2027-01-20", budget: 11600, spent: 4300, progress: 38, manager: "Tomas Weber" },
  { id: "PRJ-035", name: "POS Terminal Software", client: "Retail Plus", status: "active", startDate: "2026-11-12", endDate: "2027-04-03", budget: 33500, spent: 10700, progress: 32, manager: "Angela Brooks" },
  { id: "PRJ-036", name: "Newsletter Platform", client: "MediaLetter", status: "cancelled", startDate: "2026-10-02", endDate: "2026-12-21", budget: 8900, spent: 1600, progress: 18, manager: "Felix Turner" },
  { id: "PRJ-037", name: "Fleet Management System", client: "MoveIt Logistics", status: "active", startDate: "2026-12-06", endDate: "2027-06-17", budget: 61000, spent: 7300, progress: 9, manager: "Isabella Rossi" },
  { id: "PRJ-038", name: "Patient Portal", client: "CareClinic", status: "active", startDate: "2026-11-08", endDate: "2027-03-27", budget: 38200, spent: 13400, progress: 34, manager: "Ethan Walker" },
  { id: "PRJ-039", name: "Event Ticketing Site", client: "LiveNation Co", status: "completed", startDate: "2026-08-07", endDate: "2026-10-23", budget: 15700, spent: 15700, progress: 100, manager: "Sofia Alvarez" },
  { id: "PRJ-040", name: "Vendor Marketplace", client: "TradeHub", status: "active", startDate: "2026-12-11", endDate: "2027-06-02", budget: 44800, spent: 5200, progress: 11, manager: "Jack Morrison" },
];

export const PM_LIST_PROJECTS: ProjectListItem[] = [
  {
    id: 1,
    title: "Mobile App",
    subtitle: "Prototyping",
    progress: 78,
    timeLeft: "1 week left",
    date: "May 1, 2026",
    color: "bg-orange-500",
    progressColor: "bg-orange-500",
    badgeColor: "bg-orange-500",
    team: [
      { id: 1, name: "Toby Belhome", avatar: "/avatars/toby.jpg" },
      { id: 2, name: "Jackson Vance", avatar: "/avatars/jackson.jpg" },
      { id: 3, name: "Hally Chen", avatar: "/avatars/hally.jpg" },
    ],
  },
  {
    id: 2,
    title: "Design Learning Management System",
    subtitle: "UI/UX Design",
    progress: 32,
    timeLeft: "2 weeks left",
    date: "Jun 4, 2026",
    color: "bg-blue-200",
    progressColor: "bg-blue-500",
    badgeColor: "bg-blue-500",
    team: [
      { id: 1, name: "Hally Chen", avatar: "/avatars/hally.jpg" },
      { id: 2, name: "Sofia Lindqvist", avatar: "/avatars/sofia.jpg" },
    ],
  },
  {
    id: 3,
    title: "Chat Mobile App",
    subtitle: "Prototyping",
    progress: 64,
    timeLeft: "6 weeks left",
    date: "Oct 27, 2026",
    color: "bg-pink-200",
    progressColor: "bg-pink-500",
    badgeColor: "bg-pink-500",
    team: [
      { id: 1, name: "Toby Belhome", avatar: "/avatars/toby.jpg" },
      { id: 2, name: "Hally Chen", avatar: "/avatars/hally.jpg" },
      { id: 3, name: "Jackson Vance", avatar: "/avatars/jackson.jpg" },
      { id: 4, name: "Sofia Lindqvist", avatar: "/avatars/sofia.jpg" },
    ],
  },
  {
    id: 4,
    title: "Store Dashboard",
    subtitle: "UI/UX Design",
    progress: 45,
    timeLeft: "3 weeks left",
    date: "Sep 16, 2026",
    color: "bg-green-200",
    progressColor: "bg-green-500",
    badgeColor: "bg-green-500",
    team: [
      { id: 1, name: "Toby Belhome", avatar: "/avatars/toby.jpg" },
      { id: 2, name: "Jackson Vance", avatar: "/avatars/jackson.jpg" },
      { id: 3, name: "Sofia Lindqvist", avatar: "/avatars/sofia.jpg" },
    ],
  },
  {
    id: 5,
    title: "NFT Marketplace App",
    subtitle: "Prototyping",
    progress: 69,
    timeLeft: "4 weeks left",
    date: "Jan 3, 2026",
    color: "bg-purple-200",
    progressColor: "bg-red-500",
    badgeColor: "bg-red-500",
    team: [{ id: 1, name: "Hally Chen", avatar: "/avatars/hally.jpg" }],
  },
  {
    id: 6,
    title: "Recipe Sharing App",
    subtitle: "Prototyping",
    progress: 56,
    timeLeft: "2 weeks left",
    date: "May 9, 2026",
    color: "bg-blue-200",
    progressColor: "bg-blue-500",
    badgeColor: "bg-blue-500",
    team: [
      { id: 1, name: "Toby Belhome", avatar: "/avatars/toby.jpg" },
      { id: 2, name: "Jackson Vance", avatar: "/avatars/jackson.jpg" },
      { id: 3, name: "Hally Chen", avatar: "/avatars/hally.jpg" },
    ],
  },
  {
    id: 7,
    title: "LMS App Design",
    subtitle: "UI/UX Design",
    progress: 78,
    timeLeft: "2 weeks left",
    date: "Jan 3, 2026",
    color: "bg-yellow-200",
    progressColor: "bg-orange-500",
    badgeColor: "bg-orange-500",
    team: [
      { id: 1, name: "Hally Chen", avatar: "/avatars/hally.jpg" },
      { id: 2, name: "Sofia Lindqvist", avatar: "/avatars/sofia.jpg" },
    ],
  },
  {
    id: 8,
    title: "HR Onboarding Portal",
    subtitle: "UI/UX Design",
    progress: 25,
    timeLeft: "1 week left",
    date: "Jun 4, 2026",
    color: "bg-blue-200",
    progressColor: "bg-blue-500",
    badgeColor: "bg-blue-500",
    team: [
      { id: 1, name: "Toby Belhome", avatar: "/avatars/toby.jpg" },
      { id: 2, name: "Jackson Vance", avatar: "/avatars/jackson.jpg" },
      { id: 3, name: "Hally Chen", avatar: "/avatars/hally.jpg" },
    ],
  },
  {
    id: 9,
    title: "Fitness Tracker App",
    subtitle: "Mobile Development",
    progress: 82,
    timeLeft: "5 weeks left",
    date: "Mar 12, 2026",
    color: "bg-green-200",
    progressColor: "bg-green-500",
    badgeColor: "bg-green-500",
    team: [
      { id: 1, name: "Jackson Vance", avatar: "/avatars/jackson.jpg" },
      { id: 2, name: "Toby Belhome", avatar: "/avatars/toby.jpg" },
      { id: 3, name: "Sofia Lindqvist", avatar: "/avatars/sofia.jpg" },
    ],
  },
  {
    id: 10,
    title: "Banking Web Portal",
    subtitle: "Web Development",
    progress: 48,
    timeLeft: "3 weeks left",
    date: "Aug 22, 2026",
    color: "bg-blue-200",
    progressColor: "bg-blue-500",
    badgeColor: "bg-blue-500",
    team: [
      { id: 1, name: "Hally Chen", avatar: "/avatars/hally.jpg" },
      { id: 2, name: "Toby Belhome", avatar: "/avatars/toby.jpg" },
    ],
  },
  {
    id: 11,
    title: "Travel Booking Platform",
    subtitle: "UI/UX Design",
    progress: 91,
    timeLeft: "1 week left",
    date: "Jul 15, 2026",
    color: "bg-pink-200",
    progressColor: "bg-pink-500",
    badgeColor: "bg-pink-500",
    team: [
      { id: 1, name: "Toby Belhome", avatar: "/avatars/toby.jpg" },
      { id: 2, name: "Jackson Vance", avatar: "/avatars/jackson.jpg" },
      { id: 3, name: "Hally Chen", avatar: "/avatars/hally.jpg" },
      { id: 4, name: "Sofia Lindqvist", avatar: "/avatars/sofia.jpg" },
    ],
  },
  {
    id: 12,
    title: "Podcast Streaming App",
    subtitle: "Prototyping",
    progress: 37,
    timeLeft: "8 weeks left",
    date: "Nov 30, 2025",
    color: "bg-red-200",
    progressColor: "bg-red-500",
    badgeColor: "bg-red-500",
    team: [
      { id: 1, name: "Jackson Vance", avatar: "/avatars/jackson.jpg" },
      { id: 2, name: "Sofia Lindqvist", avatar: "/avatars/sofia.jpg" },
    ],
  },
];

export const PM_DETAIL_MILESTONES = [
  {
    title: "24 long-form articles by end of January",
    progress: "16 / 24 published",
    completed: true,
  },
  {
    title: "Top-3 ranking for 8 priority keywords",
    progress: "5 / 8 achieved",
    completed: true,
  },
  {
    title: "4x organic traffic by Jan 20",
    progress: "currently at 2.3x",
    completed: false,
  },
  {
    title: "Build 12 internal-link clusters",
    progress: "7 / 12 mapped",
    completed: false,
  },
];

export const PM_DETAIL_TASKS: ProjectDetailTask[] = [
  {
    title: 'Publish "10 Best Practices for HR Onboarding" article',
    tag: "Article",
    status: "In review",
    assignee: "Priya Patel",
    assigneeAvatar: "/avatars/sofia.jpg",
    dueDate: "Nov 24, 2026",
    dueLabel: "Due tomorrow",
  },
  {
    title: 'Draft outline for "Onboarding Automation Guide"',
    tag: "Outline",
    status: "In progress",
    assignee: "Andika",
    assigneeAvatar: "/avatars/toby.jpg",
    dueDate: "Nov 27, 2026",
    dueLabel: "Due Nov 27",
  },
  {
    title: 'Refresh SEO for "Employee Retention Metrics" post',
    tag: "SEO refresh",
    status: "In progress",
    assignee: "Priya Patel",
    assigneeAvatar: "/avatars/sofia.jpg",
    dueDate: "Nov 29, 2026",
    dueLabel: "Due Nov 29",
  },
  {
    title: "Map internal links for the payroll cluster",
    tag: "Cluster",
    status: "To do",
    assignee: "Andika",
    assigneeAvatar: "/avatars/toby.jpg",
    dueDate: "Dec 1, 2026",
    dueLabel: "Due Dec 1",
  },
  {
    title: "Keyword research for the Q1 pipeline",
    tag: "Research",
    status: "To do",
    assignee: "Marcus Rivera",
    assigneeAvatar: "/avatars/jackson.jpg",
    dueDate: "Dec 3, 2026",
    dueLabel: "Due Dec 3",
  },
  {
    title: 'Publish "Payroll Compliance Checklist" article',
    tag: "Article",
    status: "Done",
    assignee: "Priya Patel",
    assigneeAvatar: "/avatars/sofia.jpg",
    dueDate: "Nov 18, 2026",
    dueLabel: "Nov 18",
  },
  {
    title: "Set up rank tracking for priority keywords",
    tag: "SEO setup",
    status: "Done",
    assignee: "Andika",
    assigneeAvatar: "/avatars/toby.jpg",
    dueDate: "Nov 3, 2026",
    dueLabel: "Nov 3",
  },
  {
    title: "Competitor content gap analysis",
    tag: "Research",
    status: "Done",
    assignee: "Marcus Rivera",
    assigneeAvatar: "/avatars/jackson.jpg",
    dueDate: "Oct 31, 2026",
    dueLabel: "Oct 31",
  },
];

export const PM_DETAIL_TEAM = [
  {
    name: "Andika",
    role: "Project Lead",
    allocation: "100%",
    avatar: "/avatars/toby.jpg",
  },
  {
    name: "Sarah Chen",
    role: "CEO · Primary contact",
    allocation: "Client",
    avatar: "/avatars/hally.jpg",
  },
  {
    name: "Marcus Rivera",
    role: "CMO · Marketing lead",
    allocation: "Client",
    avatar: "/avatars/jackson.jpg",
  },
  {
    name: "Priya Patel",
    role: "Content Director",
    allocation: "60%",
    avatar: "/avatars/sofia.jpg",
  },
];

export const PM_DETAIL_INFO = [
  { label: "Client", value: "Acme Cloud" },
  { label: "Industry", value: "SaaS · HR-tech" },
  { label: "Started", value: "Oct 27, 2026" },
  { label: "Deadline", value: "Dec 17, 2026" },
  { label: "Budget", value: "$24,000" },
  { label: "Type", value: "Content engine" },
];

export const PM_DETAIL_FILES: ProjectDetailFile[] = [
  {
    name: "Content calendar Q1.xlsx",
    meta: "1.2 MB · Uploaded by Andika · Nov 21, 2026",
    kind: "spreadsheet",
  },
  {
    name: "HR Onboarding article draft.docx",
    meta: "348 KB · Uploaded by Priya Patel · Nov 20, 2026",
    kind: "doc",
  },
  {
    name: "Keyword research master sheet.xlsx",
    meta: "2.8 MB · Uploaded by Marcus Rivera · Nov 16, 2026",
    kind: "spreadsheet",
  },
  {
    name: "Blog header illustrations.zip",
    meta: "24.6 MB · Uploaded by Priya Patel · Nov 12, 2026",
    kind: "image",
  },
  {
    name: "Kickoff meeting recording.mp4",
    meta: "182 MB · Uploaded by Andika · Oct 28, 2026",
    kind: "video",
  },
  {
    name: "Project brief v2.pdf",
    meta: "864 KB · Uploaded by Sarah Chen · Oct 27, 2026",
    kind: "pdf",
  },
];

export const PM_DETAIL_DELIVERABLES = [
  "24 long-form articles (1,800+ words each) targeting commercial keywords",
  "SEO refresh of the 10 best performing existing posts",
  "12 internal-link clusters connecting new and existing content",
  "Monthly performance report with traffic, rankings and conversions",
];

export const PM_DETAIL_SUCCESS_METRICS = [
  "4x organic traffic by Jan 20 compared to the October baseline",
  "Top-3 ranking for 8 priority keywords",
  "15% of blog visitors reaching a product page",
  "50 demo requests attributed to blog content",
];

export const PM_DETAIL_TIMELINE: ProjectDetailMilestone[] = [
  {
    title: "Kickoff and keyword research",
    status: "Completed",
    description:
      "Project setup, keyword universe mapped, priority list agreed with Acme Cloud.",
    date: "Oct 27, 2026",
  },
  {
    title: "First 8 articles published",
    status: "Completed",
    description:
      "Initial batch live, internal linking started, rank tracking in place.",
    date: "Nov 14, 2026",
  },
  {
    title: "Mid-project review with Acme Cloud",
    status: "In progress",
    description:
      "Traffic checkpoint, keyword ranking review, and scope adjustments if needed.",
    date: "Nov 25, 2026",
  },
  {
    title: "All 24 articles published",
    status: "Upcoming",
    description:
      "Full content engine live with all internal-link clusters mapped.",
    date: "Dec 10, 2026",
  },
  {
    title: "Final report and handoff",
    status: "Upcoming",
    description:
      "Performance report, learnings, and a playbook for the in-house team.",
    date: "Dec 17, 2026",
  },
];

export const PM_DETAIL_ACTIVITY: ProjectDetailActivity[] = [
  {
    actor: "Priya Patel",
    avatar: "/avatars/sofia.jpg",
    action: 'submitted "10 Best Practices for HR Onboarding" for review',
    time: "2 hours ago",
  },
  {
    actor: "Andika",
    avatar: "/avatars/toby.jpg",
    action: "updated the project progress to 68%",
    time: "5 hours ago",
  },
  {
    actor: "Marcus Rivera",
    avatar: "/avatars/jackson.jpg",
    action: 'commented on "Employee Retention Metrics" SEO refresh',
    time: "Yesterday",
  },
  {
    actor: "Priya Patel",
    avatar: "/avatars/sofia.jpg",
    action: 'published "Payroll Compliance Checklist"',
    time: "2 days ago",
  },
  {
    actor: "Sarah Chen",
    avatar: "/avatars/hally.jpg",
    action: "approved the mid-project review agenda",
    time: "3 days ago",
  },
  {
    actor: "Andika",
    avatar: "/avatars/toby.jpg",
    action: "mapped 2 new internal-link clusters",
    time: "4 days ago",
  },
];
