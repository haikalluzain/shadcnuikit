export type TeamRole = "Viewer" | "Developer" | "Billing" | "Owner";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar: string;
  initials: string;
  role: TeamRole;
}

export interface RoleOption {
  value: TeamRole;
  description: string;
}

export const TEAM_ROLES: RoleOption[] = [
  {
    value: "Viewer",
    description: "Can view and comment.",
  },
  {
    value: "Developer",
    description: "Can view, comment and edit.",
  },
  {
    value: "Billing",
    description: "Can view, comment and manage billing.",
  },
  {
    value: "Owner",
    description: "Admin-level access to all resources.",
  },
];

export const INITIAL_TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tm-1",
    name: "Toby Belhome",
    email: "contact@bundui.io",
    avatar: "/avatars/toby.jpg",
    initials: "TB",
    role: "Viewer",
  },
  {
    id: "tm-2",
    name: "Jackson Lee",
    email: "pre@example.com",
    avatar: "/avatars/jackson.jpg",
    initials: "JL",
    role: "Developer",
  },
  {
    id: "tm-3",
    name: "Hally Gray",
    email: "hally@site.com",
    avatar: "/avatars/hally.jpg",
    initials: "HG",
    role: "Viewer",
  },
];

export interface SubscriptionPoint {
  month: string;
  subscription: number;
}

export const SUBSCRIPTIONS_DATA: SubscriptionPoint[] = [
  { month: "Apr", subscription: 240 },
  { month: "May", subscription: 300 },
  { month: "Jun", subscription: 200 },
  { month: "Jul", subscription: 278 },
  { month: "Aug", subscription: 189 },
  { month: "Sep", subscription: 239 },
  { month: "Oct", subscription: 278 },
  { month: "Nov", subscription: 328 },
];

export interface RevenuePoint {
  month: string;
  revenue: number;
}

export const REVENUE_DATA: RevenuePoint[] = [
  { month: "Apr", revenue: 9820 },
  { month: "May", revenue: 11240 },
  { month: "Jun", revenue: 10480 },
  { month: "Jul", revenue: 12610 },
  { month: "Aug", revenue: 11930 },
  { month: "Sep", revenue: 13540 },
  { month: "Oct", revenue: 12680 },
  { month: "Nov", revenue: 15231.89 },
];

export interface ChatMessage {
  id: string;
  sender: "agent" | "user";
  text: string;
}

export interface ChatContact {
  id: string;
  name: string;
  email: string;
  avatar: string;
  initials: string;
}

export const CHAT_CONTACTS: ChatContact[] = [
  {
    id: "c-sofia",
    name: "Sofia Davis",
    email: "m@example.com",
    avatar: "/avatars/sofia.jpg",
    initials: "SD",
  },
  {
    id: "c-toby",
    name: "Toby Belhome",
    email: "contact@bundui.io",
    avatar: "/avatars/toby.jpg",
    initials: "TB",
  },
  {
    id: "c-jackson",
    name: "Jackson Lee",
    email: "pre@example.com",
    avatar: "/avatars/jackson.jpg",
    initials: "JL",
  },
  {
    id: "c-hally",
    name: "Hally Gray",
    email: "hally@site.com",
    avatar: "/avatars/hally.jpg",
    initials: "HG",
  },
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: "msg-1",
    sender: "agent",
    text: "Hi, how can I help you today?",
  },
  {
    id: "msg-2",
    sender: "user",
    text: "Hey, I'm having trouble with my account.",
  },
  {
    id: "msg-3",
    sender: "agent",
    text: "What seems to be the problem?",
  },
  {
    id: "msg-4",
    sender: "user",
    text: "I can't log in.",
  },
];

export interface ExerciseMinutePoint {
  day: string;
  today: number;
  average: number;
}

export const EXERCISE_MINUTES_DATA: ExerciseMinutePoint[] = [
  { day: "Mon", today: 240, average: 400 },
  { day: "Tue", today: 139, average: 300 },
  { day: "Wed", today: 400, average: 200 },
  { day: "Thu", today: 390, average: 278 },
  { day: "Fri", today: 480, average: 189 },
  { day: "Sat", today: 380, average: 239 },
  { day: "Sun", today: 400, average: 349 },
];

export type PaymentStatus = "success" | "processing" | "failed";

export interface PaymentRecord {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: PaymentStatus;
  date: string;
  method: string;
}

export const PAYMENTS_DATA: PaymentRecord[] = [
  {
    id: "PAY-1001",
    customer: "Kenneth Thompson",
    email: "ken99@yahoo.com",
    amount: 316.0,
    status: "success",
    date: "09 Dec 2026",
    method: "Visa •••• 4242",
  },
  {
    id: "PAY-1002",
    customer: "Abraham Lincoln",
    email: "abe45@gmail.com",
    amount: 242.0,
    status: "success",
    date: "08 Dec 2026",
    method: "Mastercard •••• 8810",
  },
  {
    id: "PAY-1003",
    customer: "Monserrat Rodriguez",
    email: "monserrat44@gmail.com",
    amount: 837.0,
    status: "processing",
    date: "08 Dec 2026",
    method: "Apple Pay",
  },
  {
    id: "PAY-1004",
    customer: "Silas Johnson",
    email: "silas22@gmail.com",
    amount: 874.0,
    status: "success",
    date: "07 Dec 2026",
    method: "Visa •••• 1904",
  },
  {
    id: "PAY-1005",
    customer: "Carmella DeVito",
    email: "carmella@hotmail.com",
    amount: 721.0,
    status: "failed",
    date: "06 Dec 2026",
    method: "PayPal",
  },
  {
    id: "PAY-1006",
    customer: "Maria Garcia",
    email: "maria@gmail.com",
    amount: 529.0,
    status: "success",
    date: "05 Dec 2026",
    method: "Visa •••• 3088",
  },
  {
    id: "PAY-1007",
    customer: "James Wilson",
    email: "james34@outlook.com",
    amount: 438.0,
    status: "processing",
    date: "04 Dec 2026",
    method: "Mastercard •••• 5521",
  },
  {
    id: "PAY-1008",
    customer: "Sarah Jones",
    email: "sarah.j@yahoo.com",
    amount: 692.0,
    status: "success",
    date: "03 Dec 2026",
    method: "Apple Pay",
  },
  {
    id: "PAY-1009",
    customer: "Daniel Foster",
    email: "d.foster@gmail.com",
    amount: 415.0,
    status: "success",
    date: "02 Dec 2026",
    method: "Visa •••• 7741",
  },
  {
    id: "PAY-1010",
    customer: "Olivia Bennett",
    email: "olivia.b@icloud.com",
    amount: 948.0,
    status: "success",
    date: "01 Dec 2026",
    method: "Mastercard •••• 6120",
  },
  {
    id: "PAY-1011",
    customer: "Marcus Vance",
    email: "mvance@outlook.com",
    amount: 189.0,
    status: "failed",
    date: "29 Nov 2026",
    method: "PayPal",
  },
  {
    id: "PAY-1012",
    customer: "Elena Novak",
    email: "elena.novak@site.com",
    amount: 610.0,
    status: "processing",
    date: "27 Nov 2026",
    method: "Visa •••• 9902",
  },
  {
    id: "PAY-1013",
    customer: "Liam O'Connor",
    email: "liam.oc@gmail.com",
    amount: 765.0,
    status: "success",
    date: "25 Nov 2026",
    method: "Apple Pay",
  },
  {
    id: "PAY-1014",
    customer: "Priya Nair",
    email: "priya.nair@yahoo.com",
    amount: 340.0,
    status: "success",
    date: "22 Nov 2026",
    method: "Visa •••• 2319",
  },
  {
    id: "PAY-1015",
    customer: "Lucas Meyer",
    email: "lmeyer@bundui.io",
    amount: 512.0,
    status: "processing",
    date: "19 Nov 2026",
    method: "Mastercard •••• 4401",
  },
  {
    id: "PAY-1016",
    customer: "Hannah Kim",
    email: "hannah.kim@gmail.com",
    amount: 884.0,
    status: "success",
    date: "14 Nov 2026",
    method: "Visa •••• 1150",
  },
];
