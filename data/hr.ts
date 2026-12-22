export interface HrKpiCard {
  id: string;
  label: string;
  value: string;
  suffix?: string;
  change: string;
  positive: boolean;
  icon: "users" | "user-check" | "calendar-off" | "star";
}

export interface AttendanceOverviewPoint {
  day: string;
  onTime: number;
  late: number;
  absent: number;
}

export type EmployeeStatus = "full-time" | "freelance";

export interface HrEmployee {
  id: string;
  name: string;
  avatar: string;
  email: string;
  role: string;
  department: string;
  status: EmployeeStatus;
}

export interface DepartmentPerformanceItem {
  name: string;
  value: number;
  growth: string;
  opacityPct: number;
}

export interface WorkCalendarEvent {
  title: string;
  place: string;
  time: string;
  type: "video" | "webinar" | "call" | "room" | "sync" | "review" | "casual";
}

export interface UpcomingTimeOffItem {
  initials: string;
  name: string;
  reason: string;
  dates: string;
  duration: string;
}

export const HR_KPI_CARDS: HrKpiCard[] = [
  {
    id: "total-employees",
    label: "Total Employees",
    value: "1,198",
    change: "+2.8%",
    positive: true,
    icon: "users",
  },
  {
    id: "attendance-rate",
    label: "Attendance Rate",
    value: "90.3%",
    change: "+2.7%",
    positive: true,
    icon: "user-check",
  },
  {
    id: "leave-requests",
    label: "Leave Requests",
    value: "118",
    change: "-0.5%",
    positive: false,
    icon: "calendar-off",
  },
  {
    id: "average-kpi",
    label: "Average KPI",
    value: "8.9",
    suffix: "/10",
    change: "+0.8%",
    positive: true,
    icon: "star",
  },
];

export const HR_ATTENDANCE_OVERVIEW_DATA: AttendanceOverviewPoint[] = [
  { day: "Mon", onTime: 930, late: 152, absent: 116 },
  { day: "Tue", onTime: 960, late: 136, absent: 102 },
  { day: "Wed", onTime: 985, late: 122, absent: 91 },
  { day: "Thu", onTime: 925, late: 158, absent: 115 },
  { day: "Fri", onTime: 860, late: 188, absent: 150 },
  { day: "Sat", onTime: 400, late: 66, absent: 54 },
  { day: "Sun", onTime: 170, late: 36, absent: 22 },
];

export const HR_EMPLOYEES: HrEmployee[] = [
  {
    id: "58386974",
    name: "Justin Vetrovs",
    avatar: "/avatars/toby.jpg",
    email: "justinve@gmail.com",
    role: "Project Manager",
    department: "Team Projects",
    status: "full-time",
  },
  {
    id: "47958597",
    name: "Ahmad Kenter",
    avatar: "/avatars/jackson.jpg",
    email: "kenterah@gmail.com",
    role: "Web Designer",
    department: "Head of Projects",
    status: "full-time",
  },
  {
    id: "30583964",
    name: "Davis Herwitz",
    avatar: "/avatars/toby.jpg",
    email: "davishe@gmail.com",
    role: "Marketing Coordinator",
    department: "Client & Team Work",
    status: "full-time",
  },
  {
    id: "48276925",
    name: "Marcus George",
    avatar: "/avatars/jackson.jpg",
    email: "marcusg@gmail.com",
    role: "Product Designer",
    department: "Case Study",
    status: "freelance",
  },
  {
    id: "51820437",
    name: "Lydia Bergson",
    avatar: "/avatars/hally.jpg",
    email: "lydiab@gmail.com",
    role: "Web Designer",
    department: "Design System",
    status: "freelance",
  },
  {
    id: "63947210",
    name: "Priya Raghav",
    avatar: "/avatars/sofia.jpg",
    email: "priyar@gmail.com",
    role: "Project Manager",
    department: "Team Projects",
    status: "full-time",
  },
];

export const HR_DEPARTMENT_PERFORMANCE: DepartmentPerformanceItem[] = [
  { name: "Marketing", value: 456, growth: "3.3%", opacityPct: 100 },
  { name: "Engineering", value: 678, growth: "8.1%", opacityPct: 80 },
  { name: "Finance", value: 300, growth: "19.9%", opacityPct: 62 },
  { name: "Design", value: 219, growth: "3.3%", opacityPct: 46 },
  { name: "Sales", value: 783, growth: "9.0%", opacityPct: 32 },
  { name: "Support", value: 654, growth: "2.1%", opacityPct: 20 },
];

export const HR_CALENDAR_DAYS = [
  { day: 1, label: "Mo" },
  { day: 2, label: "Tu" },
  { day: 3, label: "We" },
  { day: 4, label: "Th" },
  { day: 5, label: "Fr" },
  { day: 6, label: "Sa" },
  { day: 7, label: "Su" },
];

export const HR_CALENDAR_EVENTS: Record<number, WorkCalendarEvent[]> = {
  1: [
    {
      title: "Weekly Kick-Off",
      place: "Online",
      time: "09:00 AM",
      type: "video",
    },
    {
      title: "Recruitment Sync",
      place: "Meeting Room B",
      time: "02:00 PM",
      type: "sync",
    },
  ],
  2: [
    {
      title: "Onboarding: New Hires",
      place: "Online",
      time: "10:00 AM",
      type: "webinar",
    },
    {
      title: "Payroll Review Call",
      place: "Online",
      time: "03:30 PM",
      type: "call",
    },
  ],
  3: [
    {
      title: "Employee Safety Workshop",
      place: "Online",
      time: "01:30 PM",
      type: "video",
    },
    {
      title: "Team Huddle",
      place: "Online",
      time: "08:30 AM",
      type: "webinar",
    },
    {
      title: "Business Presentation",
      place: "Conference Room",
      time: "11:00 AM",
      type: "room",
    },
  ],
  4: [
    {
      title: "Performance Reviews",
      place: "Meeting Room A",
      time: "09:30 AM",
      type: "review",
    },
    {
      title: "1:1 with Design Lead",
      place: "Online",
      time: "04:00 PM",
      type: "video",
    },
  ],
  5: [
    {
      title: "All-Hands Meeting",
      place: "Main Hall",
      time: "10:00 AM",
      type: "room",
    },
    {
      title: "Friday Social",
      place: "Lounge",
      time: "05:00 PM",
      type: "casual",
    },
  ],
  6: [
    {
      title: "Wellness Program",
      place: "Online",
      time: "11:00 AM",
      type: "webinar",
    },
  ],
  7: [],
};

export const HR_HEATMAP_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const HR_HEATMAP_ROWS: Array<{
  hour: string;
  opacities: number[];
}> = [
  { hour: "12.00", opacities: [6, 6, 6, 6, 6, 6] },
  { hour: "11.00", opacities: [6, 6, 6, 6, 65, 6] },
  { hour: "10.00", opacities: [20, 20, 65, 20, 65, 20] },
  { hour: "09.00", opacities: [40, 40, 65, 40, 65, 65] },
  { hour: "08.00", opacities: [100, 100, 100, 100, 100, 100] },
];

export const HR_UPCOMING_TIME_OFF: UpcomingTimeOffItem[] = [
  {
    initials: "EW",
    name: "Emma Wilson",
    reason: "Annual leave",
    dates: "Nov 26 - Nov 29",
    duration: "4 days",
  },
  {
    initials: "LC",
    name: "Liam Carter",
    reason: "Sick leave",
    dates: "Nov 25",
    duration: "1 day",
  },
  {
    initials: "SN",
    name: "Sofia Nguyen",
    reason: "Parental leave",
    dates: "Dec 2 - Dec 13",
    duration: "10 days",
  },
];
