export const HOSPITAL_ANCHOR_DATE = new Date(2026, 11, 21);

export type HospitalKpiItem = {
  label: string;
  value: string;
  change: number;
  positive: boolean;
  icon: "calendar" | "users" | "scissors" | "dollar";
};

export const HOSPITAL_KPIS: HospitalKpiItem[] = [
  {
    label: "Total appointments",
    value: "2,350",
    change: 20.1,
    positive: true,
    icon: "calendar",
  },
  {
    label: "New patients",
    value: "145",
    change: 18.4,
    positive: true,
    icon: "users",
  },
  {
    label: "Operations",
    value: "89",
    change: -19,
    positive: false,
    icon: "scissors",
  },
  {
    label: "Total revenue",
    value: "$9,583",
    change: 20.1,
    positive: true,
    icon: "dollar",
  },
];

export type PatientVisitYear = "2026" | "2025" | "2024" | "2023";

export type PatientVisitPoint = {
  month: string;
  female: number;
  male: number;
  child: number;
};

export const PATIENT_VISIT_YEARS: { value: PatientVisitYear; label: string }[] = [
  { value: "2026", label: "2026" },
  { value: "2025", label: "2025" },
  { value: "2024", label: "2024" },
  { value: "2023", label: "2023" },
];

export const PATIENT_VISITS_BY_YEAR: Record<PatientVisitYear, PatientVisitPoint[]> = {
  "2026": [
    { month: "Jan", female: 186, male: 140, child: 150 },
    { month: "Feb", female: 305, male: 230, child: 176 },
    { month: "Mar", female: 237, male: 120, child: 190 },
    { month: "Apr", female: 173, male: 190, child: 170 },
    { month: "May", female: 209, male: 130, child: 129 },
    { month: "Jun", female: 214, male: 90, child: 180 },
    { month: "Jul", female: 248, male: 162, child: 141 },
    { month: "Aug", female: 231, male: 175, child: 158 },
    { month: "Sep", female: 262, male: 188, child: 196 },
    { month: "Oct", female: 279, male: 201, child: 172 },
    { month: "Nov", female: 266, male: 214, child: 185 },
  ],
  "2025": [
    { month: "Jan", female: 165, male: 124, child: 132 },
    { month: "Feb", female: 272, male: 204, child: 158 },
    { month: "Mar", female: 215, male: 112, child: 168 },
    { month: "Apr", female: 156, male: 169, child: 148 },
    { month: "May", female: 190, male: 118, child: 118 },
    { month: "Jun", female: 198, male: 98, child: 160 },
    { month: "Jul", female: 226, male: 145, child: 130 },
    { month: "Aug", female: 210, male: 158, child: 142 },
    { month: "Sep", female: 241, male: 171, child: 174 },
    { month: "Oct", female: 254, male: 184, child: 156 },
    { month: "Nov", female: 244, male: 192, child: 169 },
  ],
  "2024": [
    { month: "Jan", female: 142, male: 110, child: 118 },
    { month: "Feb", female: 240, male: 182, child: 142 },
    { month: "Mar", female: 192, male: 102, child: 152 },
    { month: "Apr", female: 141, male: 148, child: 131 },
    { month: "May", female: 171, male: 106, child: 108 },
    { month: "Jun", female: 179, male: 88, child: 144 },
    { month: "Jul", female: 202, male: 129, child: 119 },
    { month: "Aug", female: 189, male: 140, child: 128 },
    { month: "Sep", female: 216, male: 154, child: 156 },
    { month: "Oct", female: 228, male: 166, child: 140 },
    { month: "Nov", female: 218, male: 172, child: 151 },
  ],
  "2023": [
    { month: "Jan", female: 126, male: 98, child: 104 },
    { month: "Feb", female: 212, male: 164, child: 128 },
    { month: "Mar", female: 170, male: 94, child: 136 },
    { month: "Apr", female: 128, male: 132, child: 118 },
    { month: "May", female: 152, male: 96, child: 98 },
    { month: "Jun", female: 160, male: 80, child: 129 },
    { month: "Jul", female: 181, male: 116, child: 107 },
    { month: "Aug", female: 170, male: 124, child: 114 },
    { month: "Sep", female: 193, male: 138, child: 139 },
    { month: "Oct", female: 204, male: 149, child: 125 },
    { month: "Nov", female: 195, male: 155, child: 136 },
  ],
};

export type DepartmentPatientItem = {
  department: "cardiology" | "neurology" | "oncology" | "pediatrics";
  patients: number;
};

export const PATIENTS_BY_DEPARTMENT: DepartmentPatientItem[] = [
  { department: "cardiology", patients: 275 },
  { department: "neurology", patients: 200 },
  { department: "oncology", patients: 187 },
  { department: "pediatrics", patients: 173 },
];

export type PlannedAppointmentItem = {
  id: string;
  avatar: string;
  initials: string;
  day: number;
  hour: string;
  title: string;
  description: string;
  status: "active" | "pending";
  statusColor: "success" | "warning";
};

export const PLANNED_CALENDAR_APPOINTMENTS: PlannedAppointmentItem[] = [
  {
    id: "pa-1",
    avatar: "/avatars/hally.jpg",
    initials: "DP",
    day: 1,
    hour: "10:00-11:00 AM",
    title: "General Health Check up",
    description: "Dr. Dianne Philips",
    status: "active",
    statusColor: "success",
  },
  {
    id: "pa-2",
    avatar: "/avatars/sofia.jpg",
    initials: "JS",
    day: 1,
    hour: "05:00-06:00 PM",
    title: "Temporary Headache",
    description: "Dr. Jenny Smith",
    status: "pending",
    statusColor: "warning",
  },
  {
    id: "pa-3",
    avatar: "/avatars/jackson.jpg",
    initials: "JD",
    day: 5,
    hour: "09:00-10:00 AM",
    title: "Follow-up Visit",
    description: "Dr. John Davis",
    status: "active",
    statusColor: "success",
  },
  {
    id: "pa-4",
    avatar: "/avatars/hally.jpg",
    initials: "SW",
    day: 8,
    hour: "02:00-03:00 PM",
    title: "Lab Results Review",
    description: "Dr. Sarah Wilson",
    status: "pending",
    statusColor: "warning",
  },
  {
    id: "pa-5",
    avatar: "/avatars/toby.jpg",
    initials: "MB",
    day: 8,
    hour: "11:00-12:00 PM",
    title: "Physical Therapy",
    description: "Dr. Mike Brown",
    status: "active",
    statusColor: "success",
  },
  {
    id: "pa-6",
    avatar: "/avatars/sofia.jpg",
    initials: "EL",
    day: 8,
    hour: "04:00-05:00 PM",
    title: "Cardiac Check",
    description: "Dr. Emma Lee",
    status: "pending",
    statusColor: "warning",
  },
  {
    id: "pa-7",
    avatar: "/avatars/jackson.jpg",
    initials: "JT",
    day: 12,
    hour: "10:30-11:30 AM",
    title: "Diabetes Management",
    description: "Dr. James Taylor",
    status: "active",
    statusColor: "success",
  },
  {
    id: "pa-8",
    avatar: "/avatars/hally.jpg",
    initials: "LA",
    day: 12,
    hour: "08:00-09:00 AM",
    title: "Blood Pressure Check",
    description: "Dr. Lisa Anderson",
    status: "active",
    statusColor: "success",
  },
  {
    id: "pa-9",
    avatar: "/avatars/toby.jpg",
    initials: "RC",
    day: 15,
    hour: "01:00-02:00 PM",
    title: "X-Ray Review",
    description: "Dr. Robert Clark",
    status: "pending",
    statusColor: "warning",
  },
  {
    id: "pa-10",
    avatar: "/avatars/sofia.jpg",
    initials: "AM",
    day: 20,
    hour: "03:00-04:00 PM",
    title: "Vaccination",
    description: "Dr. Anna Martinez",
    status: "active",
    statusColor: "success",
  },
  {
    id: "pa-11",
    avatar: "/avatars/hally.jpg",
    initials: "DP",
    day: 20,
    hour: "10:00-11:00 AM",
    title: "General Health Check up",
    description: "Dr. Dianne Philips",
    status: "active",
    statusColor: "success",
  },
  {
    id: "pa-12",
    avatar: "/avatars/jackson.jpg",
    initials: "JD",
    day: 20,
    hour: "09:00-10:00 AM",
    title: "Follow-up Visit",
    description: "Dr. John Davis",
    status: "active",
    statusColor: "success",
  },
  {
    id: "pa-13",
    avatar: "/avatars/sofia.jpg",
    initials: "JS",
    day: 24,
    hour: "05:00-06:00 PM",
    title: "Temporary Headache",
    description: "Dr. Jenny Smith",
    status: "pending",
    statusColor: "warning",
  },
  {
    id: "pa-14",
    avatar: "/avatars/toby.jpg",
    initials: "SW",
    day: 24,
    hour: "02:00-03:00 PM",
    title: "Lab Results Review",
    description: "Dr. Sarah Wilson",
    status: "pending",
    statusColor: "warning",
  },
];

export type HospitalNoteItem = {
  id: number;
  date: Date;
  text: string;
};

export const INITIAL_HOSPITAL_NOTES: HospitalNoteItem[] = [
  { id: 1, date: new Date(2026, 10, 26), text: "Dr. Smith's surgery at 10 AM" },
  { id: 2, date: new Date(2026, 10, 25), text: "Staff meeting at 2 PM" },
  { id: 3, date: new Date(2026, 10, 24), text: "New patient orientation" },
  { id: 4, date: new Date(2026, 10, 21), text: "Pharmacy inventory check" },
  { id: 5, date: new Date(2026, 10, 19), text: "Night shift handover review" },
  { id: 6, date: new Date(2026, 10, 17), text: "Fire safety drill, ward B" },
  { id: 7, date: new Date(2026, 10, 14), text: "Annual health checkup" },
];

export type TopTreatmentItem = {
  name: string;
  patientCount: number;
  percentage: number;
  colorClass: string;
};

export const TOP_TREATMENTS: TopTreatmentItem[] = [
  { name: "Physical Therapy", patientCount: 500, percentage: 78, colorClass: "bg-amber-500" },
  { name: "Cardiac Care", patientCount: 350, percentage: 48, colorClass: "bg-indigo-500" },
  { name: "Diabetes Management", patientCount: 450, percentage: 84, colorClass: "bg-green-500" },
  { name: "Orthopedic Surgery", patientCount: 280, percentage: 62, colorClass: "bg-purple-500" },
  { name: "Mental Health", patientCount: 320, percentage: 71, colorClass: "bg-pink-500" },
  { name: "Respiratory Care", patientCount: 240, percentage: 66, colorClass: "bg-sky-500" },
  { name: "Dermatology", patientCount: 190, percentage: 89, colorClass: "bg-teal-500" },
];

export const TOP_TREATMENT_TOTAL = 3278;
export const TOP_TREATMENT_DELTA = 178;

export type UpcomingAppointmentItem = {
  id: number;
  patient: string;
  date: string;
  time: string;
  doctor: string;
  department: string;
};

export const UPCOMING_APPOINTMENTS: UpcomingAppointmentItem[] = [
  {
    id: 1,
    patient: "John Swift",
    date: "Nov 25, 2026",
    time: "10:00 AM",
    doctor: "Dr. Smith",
    department: "Cardiology",
  },
  {
    id: 2,
    patient: "Jane Smith",
    date: "Nov 25, 2026",
    time: "11:30 AM",
    doctor: "Dr. Johnson",
    department: "Neurology",
  },
  {
    id: 3,
    patient: "Bob Wilson",
    date: "Nov 26, 2026",
    time: "2:00 PM",
    doctor: "Dr. Brown",
    department: "Oncology",
  },
  {
    id: 4,
    patient: "Alice Taylor",
    date: "Nov 27, 2026",
    time: "3:30 PM",
    doctor: "Dr. Davis",
    department: "Pediatrics",
  },
  {
    id: 5,
    patient: "Bill Galon",
    date: "Nov 27, 2026",
    time: "2:30 PM",
    doctor: "Dr. Karen",
    department: "Neurology",
  },
  {
    id: 6,
    patient: "Mike Dall",
    date: "Nov 30, 2026",
    time: "2:30 PM",
    doctor: "Dr. Karen",
    department: "Cardiology",
  },
  {
    id: 7,
    patient: "Emma Clark",
    date: "Dec 1, 2026",
    time: "9:15 AM",
    doctor: "Dr. Brown",
    department: "Oncology",
  },
];

export type PatientProcedureItem = {
  id: number;
  name: string;
  email: string;
  initials: string;
  avatar: string;
  procedure: string;
  date: string;
};

export const PATIENTS_LAST_PROCEDURE: PatientProcedureItem[] = [
  {
    id: 1,
    name: "Olivia Martin",
    email: "olivia.martin@email.com",
    initials: "OM",
    avatar: "/avatars/hally.jpg",
    procedure: "Appendectomy",
    date: "Nov 23, 2026",
  },
  {
    id: 2,
    name: "Jackson Lee",
    email: "jackson.lee@email.com",
    initials: "JL",
    avatar: "/avatars/jackson.jpg",
    procedure: "Knee Arthroscopy",
    date: "Nov 21, 2026",
  },
  {
    id: 3,
    name: "Isabella Nguyen",
    email: "isabella.nguyen@email.com",
    initials: "IN",
    avatar: "/avatars/sofia.jpg",
    procedure: "Cataract Surgery",
    date: "Nov 19, 2026",
  },
  {
    id: 4,
    name: "William Chen",
    email: "william.chen@email.com",
    initials: "WC",
    avatar: "/avatars/toby.jpg",
    procedure: "Colonoscopy",
    date: "Nov 17, 2026",
  },
  {
    id: 5,
    name: "Can Jackson",
    email: "can.jackson@email.com",
    initials: "CJ",
    avatar: "/avatars/jackson.jpg",
    procedure: "Colonoscopy",
    date: "Nov 14, 2026",
  },
  {
    id: 6,
    name: "Sophia Ramirez",
    email: "sophia.ramirez@email.com",
    initials: "SR",
    avatar: "/avatars/sofia.jpg",
    procedure: "Gallbladder Removal",
    date: "Nov 12, 2026",
  },
];

export type HospitalReportStatus = "Paid" | "Pending" | "Overdue";

export type HospitalReportRecord = {
  id: string;
  date: string;
  department: string;
  amount: number;
  paymentMethod: string;
  status: HospitalReportStatus;
};

export const HOSPITAL_REPORTS: HospitalReportRecord[] = [
  { id: "1", date: "2026-08-01", department: "Emergency", amount: 1500, paymentMethod: "Credit Card", status: "Paid" },
  { id: "2", date: "2026-08-03", department: "Cardiology", amount: 2200, paymentMethod: "Insurance", status: "Pending" },
  { id: "3", date: "2026-08-05", department: "Pediatrics", amount: 800, paymentMethod: "Cash", status: "Paid" },
  { id: "4", date: "2026-08-07", department: "Orthopedics", amount: 3000, paymentMethod: "Insurance", status: "Overdue" },
  { id: "5", date: "2026-08-09", department: "Neurology", amount: 2500, paymentMethod: "Credit Card", status: "Paid" },
  { id: "6", date: "2026-08-11", department: "Oncology", amount: 4000, paymentMethod: "Insurance", status: "Pending" },
  { id: "7", date: "2026-08-13", department: "Radiology", amount: 1800, paymentMethod: "Cash", status: "Paid" },
  { id: "8", date: "2026-08-15", department: "Surgery", amount: 5500, paymentMethod: "Insurance", status: "Overdue" },
  { id: "9", date: "2026-08-17", department: "Dermatology", amount: 1200, paymentMethod: "Credit Card", status: "Paid" },
  { id: "10", date: "2026-08-19", department: "Psychiatry", amount: 950, paymentMethod: "Cash", status: "Pending" },
];
