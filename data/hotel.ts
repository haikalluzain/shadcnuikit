export interface HotelKpiCard {
  id: string;
  label: string;
  value: string;
  change: string;
  positive: boolean;
  subtitle: string;
  icon: "clock" | "log-out" | "users" | "dollar-sign";
}

export interface ReservationSlice {
  name: "confirmed" | "checkedIn" | "checkedOut";
  label: string;
  value: number;
  pct: number;
}

export type CampaignRangeKey =
  | "this-week"
  | "last-week"
  | "this-month"
  | "last-month"
  | "last-3-months";

export interface CampaignPeriodData {
  booked: number;
  visited: number;
  performanceChange: number;
  chartData: Array<{ date: string; visited: number; booked: number }>;
}

export interface HotelActivityItem {
  id: string;
  name: string;
  avatar: string;
  room: string;
  description: string;
  time: string;
}

export type RevenuePeriodKey = "weekly" | "monthly" | "yearly";

export interface RevenuePeriodData {
  total: number;
  percentageChange: number;
  data: Array<{ day: string; revenue: number; projected: number }>;
}

export type BookingChannelPeriodKey = "daily" | "weekly" | "monthly" | "yearly";

export interface BookingChannelStats {
  onlineBooking: number;
  offlineBooking: number;
  change: number;
}

export type HotelBookingRowStatus = "Checked-In" | "Pending";
export type HotelRoomType = "Deluxe" | "Standard" | "Suite";

export interface HotelBookingRecord {
  bookingId: string;
  guestName: string;
  roomType: HotelRoomType;
  roomNumber: string;
  duration: string;
  checkIn: string;
  checkOut: string;
  status: HotelBookingRowStatus;
}

export type MeetingBookingStatus =
  | "finished"
  | "cancelled"
  | "approved"
  | "pending";

export interface MeetingRoomBooking {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  phone: string;
  status: MeetingBookingStatus;
  room: number;
  timeSlot: string;
  date: string;
}

export const HOTEL_KPI_CARDS: HotelKpiCard[] = [
  {
    id: "check-ins",
    label: "Check-ins today",
    value: "200",
    change: "+8.2%",
    positive: true,
    subtitle: "of 1,000 rooms",
    icon: "clock",
  },
  {
    id: "check-outs",
    label: "Check-outs today",
    value: "34",
    change: "-3.1%",
    positive: false,
    subtitle: "of 520 bookings",
    icon: "log-out",
  },
  {
    id: "total-guests",
    label: "Total guests",
    value: "3,432",
    change: "+12.4%",
    positive: true,
    subtitle: "vs last month",
    icon: "users",
  },
  {
    id: "total-revenue",
    label: "Total revenue",
    value: "$668,726",
    change: "+5.6%",
    positive: true,
    subtitle: "vs last month",
    icon: "dollar-sign",
  },
];

export const RESERVATIONS_SLICES: ReservationSlice[] = [
  { name: "confirmed", label: "Confirmed", value: 180, pct: 50 },
  { name: "checkedIn", label: "Checked in", value: 120, pct: 33 },
  { name: "checkedOut", label: "Checked out", value: 62, pct: 17 },
];

export const RESERVATIONS_WEEK_SALES = 86000;

export const CAMPAIGN_OVERVIEW_PERIODS: Record<
  CampaignRangeKey,
  CampaignPeriodData
> = {
  "this-week": {
    booked: 290,
    visited: 638,
    performanceChange: 12,
    chartData: [
      { date: "Aug 15", visited: 45, booked: 30 },
      { date: "Aug 16", visited: 20, booked: 10 },
      { date: "Aug 17", visited: 60, booked: 25 },
      { date: "Aug 18", visited: 95, booked: 60 },
      { date: "Aug 19", visited: 140, booked: 110 },
      { date: "Aug 20", visited: 10, booked: 45 },
      { date: "Aug 21", visited: 110, booked: 90 },
    ],
  },
  "last-week": {
    booked: 245,
    visited: 520,
    performanceChange: 8,
    chartData: [
      { date: "Aug 8", visited: 35, booked: 25 },
      { date: "Aug 9", visited: 50, booked: 35 },
      { date: "Aug 10", visited: 80, booked: 45 },
      { date: "Aug 11", visited: 70, booked: 50 },
      { date: "Aug 12", visited: 100, booked: 70 },
      { date: "Aug 13", visited: 85, booked: 55 },
      { date: "Aug 14", visited: 100, booked: 65 },
    ],
  },
  "this-month": {
    booked: 850,
    visited: 1920,
    performanceChange: 15,
    chartData: [
      { date: "Aug 1", visited: 180, booked: 120 },
      { date: "Aug 6", visited: 220, booked: 150 },
      { date: "Aug 11", visited: 280, booked: 190 },
      { date: "Aug 16", visited: 320, booked: 210 },
      { date: "Aug 21", visited: 290, booked: 180 },
    ],
  },
  "last-month": {
    booked: 780,
    visited: 1750,
    performanceChange: 10,
    chartData: [
      { date: "Jul 1", visited: 150, booked: 100 },
      { date: "Jul 8", visited: 200, booked: 130 },
      { date: "Jul 15", visited: 250, booked: 170 },
      { date: "Jul 22", visited: 300, booked: 200 },
      { date: "Jul 29", visited: 280, booked: 180 },
    ],
  },
  "last-3-months": {
    booked: 2100,
    visited: 4800,
    performanceChange: 22,
    chartData: [
      { date: "Jun", visited: 1400, booked: 600 },
      { date: "Jul", visited: 1600, booked: 700 },
      { date: "Aug", visited: 1800, booked: 800 },
    ],
  },
};

export const HOTEL_RECENT_ACTIVITIES: HotelActivityItem[] = [
  {
    id: "1",
    name: "Wade Warren",
    avatar: "/avatars/toby.jpg",
    room: "2747",
    description: "requested for a coffee and water",
    time: "16 mins",
  },
  {
    id: "2",
    name: "Esther Howard",
    avatar: "/avatars/hally.jpg",
    room: "3565",
    description: "Book and manage conference.",
    time: "24 mins",
  },
  {
    id: "3",
    name: "Leslie Alexander",
    avatar: "/avatars/sofia.jpg",
    room: "3546",
    description: "Provide information about local.",
    time: "32 mins",
  },
  {
    id: "4",
    name: "Guy Hawkins",
    avatar: "/avatars/jackson.jpg",
    room: "5654",
    description: "Allow guests to view and settle.",
    time: "48 mins",
  },
];

export const HOTEL_REVENUE_PERIODS: Record<
  RevenuePeriodKey,
  RevenuePeriodData
> = {
  weekly: {
    total: 12480,
    percentageChange: 16,
    data: [
      { day: "Sat", revenue: 2500, projected: 1500 },
      { day: "Sun", revenue: 4500, projected: 2000 },
      { day: "Mon", revenue: 3200, projected: 1800 },
      { day: "Tue", revenue: 6500, projected: 1500 },
      { day: "Wed", revenue: 4200, projected: 1800 },
      { day: "Thu", revenue: 5500, projected: 2000 },
      { day: "Fri", revenue: 3800, projected: 1700 },
    ],
  },
  monthly: {
    total: 59000,
    percentageChange: 22,
    data: [
      { day: "Week 1", revenue: 8500, projected: 3500 },
      { day: "Week 2", revenue: 12000, projected: 4000 },
      { day: "Week 3", revenue: 9500, projected: 4500 },
      { day: "Week 4", revenue: 14000, projected: 3000 },
    ],
  },
  yearly: {
    total: 643000,
    percentageChange: 35,
    data: [
      { day: "Jan", revenue: 28000, projected: 12000 },
      { day: "Feb", revenue: 32000, projected: 10000 },
      { day: "Mar", revenue: 38000, projected: 14000 },
      { day: "Apr", revenue: 30000, projected: 15000 },
      { day: "May", revenue: 42000, projected: 10000 },
      { day: "Jun", revenue: 45000, projected: 12000 },
      { day: "Jul", revenue: 40000, projected: 16000 },
      { day: "Aug", revenue: 44000, projected: 14000 },
      { day: "Sep", revenue: 48000, projected: 10000 },
      { day: "Oct", revenue: 38000, projected: 18000 },
      { day: "Nov", revenue: 52000, projected: 12000 },
      { day: "Dec", revenue: 58000, projected: 15000 },
    ],
  },
};

export const HOTEL_BOOKING_CHANNELS: Record<
  BookingChannelPeriodKey,
  BookingChannelStats
> = {
  daily: { onlineBooking: 200, offlineBooking: 478, change: 4.1 },
  weekly: { onlineBooking: 2500, offlineBooking: 2252, change: 6.8 },
  monthly: { onlineBooking: 14839, offlineBooking: 5556, change: 11.2 },
  yearly: { onlineBooking: 195000, offlineBooking: 49746, change: 18.5 },
};

export const HOTEL_BOOKING_LIST: HotelBookingRecord[] = [
  {
    bookingId: "LG-B00108",
    guestName: "Angus Copper",
    roomType: "Deluxe",
    roomNumber: "Room 101",
    duration: "3 nights",
    checkIn: "June 19, 2028",
    checkOut: "June 22, 2028",
    status: "Checked-In",
  },
  {
    bookingId: "LG-B00109",
    guestName: "Catherine Lopp",
    roomType: "Standard",
    roomNumber: "Room 202",
    duration: "2 nights",
    checkIn: "June 19, 2028",
    checkOut: "June 21, 2028",
    status: "Checked-In",
  },
  {
    bookingId: "LG-B00110",
    guestName: "Edgar Irving",
    roomType: "Suite",
    roomNumber: "Room 303",
    duration: "5 nights",
    checkIn: "June 19, 2028",
    checkOut: "June 24, 2028",
    status: "Pending",
  },
  {
    bookingId: "LG-B00111",
    guestName: "Ice B. Holand",
    roomType: "Standard",
    roomNumber: "Room 105",
    duration: "4 nights",
    checkIn: "June 19, 2028",
    checkOut: "June 23, 2028",
    status: "Checked-In",
  },
  {
    bookingId: "LG-B00112",
    guestName: "John Smith",
    roomType: "Deluxe",
    roomNumber: "Room 201",
    duration: "2 nights",
    checkIn: "June 20, 2028",
    checkOut: "June 22, 2028",
    status: "Pending",
  },
  {
    bookingId: "LG-B00113",
    guestName: "Mary Johnson",
    roomType: "Suite",
    roomNumber: "Room 401",
    duration: "7 nights",
    checkIn: "June 21, 2028",
    checkOut: "June 28, 2028",
    status: "Checked-In",
  },
];

export const DEFAULT_BOOKING_ANCHOR_DATE = new Date(2026, 11, 21);
export const DEFAULT_BOOKING_ANCHOR_ISO = "2026-12-21";

export const MEETING_TIME_SLOTS = [
  "07:00 AM",
  "08:00 AM",
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 AM",
  "13:00 AM",
];

export const MEETING_ROOMS = [
  "Room 1",
  "Room 2",
  "Room 3",
  "Room 4",
  "Room 5",
  "Room 6",
  "Room 7",
];

export const INITIAL_MEETING_BOOKINGS: MeetingRoomBooking[] = [
  {
    id: "ID1928309",
    name: "Renata",
    startTime: "07:00 PM",
    endTime: "08:00 PM",
    phone: "0812 3290 0992",
    status: "finished",
    room: 1,
    timeSlot: "07:00 AM",
    date: DEFAULT_BOOKING_ANCHOR_ISO,
  },
  {
    id: "ID1928310",
    name: "Marcel",
    startTime: "07:00 PM",
    endTime: "08:00 PM",
    phone: "0812 3290 0992",
    status: "cancelled",
    room: 2,
    timeSlot: "07:00 AM",
    date: DEFAULT_BOOKING_ANCHOR_ISO,
  },
  {
    id: "ID1928311",
    name: "Damar",
    startTime: "07:00 PM",
    endTime: "10:00 PM",
    phone: "0812 3290 0992",
    status: "approved",
    room: 3,
    timeSlot: "07:00 AM",
    date: DEFAULT_BOOKING_ANCHOR_ISO,
  },
  {
    id: "ID1928312",
    name: "Renata",
    startTime: "09:00 PM",
    endTime: "10:00 PM",
    phone: "0812 3290 0992",
    status: "pending",
    room: 1,
    timeSlot: "09:00 AM",
    date: DEFAULT_BOOKING_ANCHOR_ISO,
  },
  {
    id: "ID1928313",
    name: "Dr. Yosep",
    startTime: "09:00 PM",
    endTime: "10:00 PM",
    phone: "0812 3290 0992",
    status: "approved",
    room: 2,
    timeSlot: "09:00 AM",
    date: DEFAULT_BOOKING_ANCHOR_ISO,
  },
  {
    id: "ID1928314",
    name: "Jauhari",
    startTime: "11:00 PM",
    endTime: "12:00 PM",
    phone: "0812 3290 0992",
    status: "approved",
    room: 1,
    timeSlot: "11:00 AM",
    date: DEFAULT_BOOKING_ANCHOR_ISO,
  },
  {
    id: "ID1928315",
    name: "Anita",
    startTime: "11:00 PM",
    endTime: "12:00 PM",
    phone: "0812 3290 0992",
    status: "approved",
    room: 2,
    timeSlot: "11:00 AM",
    date: DEFAULT_BOOKING_ANCHOR_ISO,
  },
];
