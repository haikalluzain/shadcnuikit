export type FileItemType =
  | "document"
  | "image"
  | "video"
  | "audio"
  | "archive"
  | "other";

export interface FileCategoryCardData {
  id: string;
  label: string;
  count: number;
  sizeGb: number;
  percent: number;
  icon: "document" | "image" | "video" | "folder";
  badgeClass: string;
}

export interface StorageSegment {
  label: string;
  sizeGb: number;
  colorClass: string;
  widthPercent: number;
}

export interface MonthlyTransferPoint {
  month: string;
  desktop: number;
  mobile: number;
}

export type UploadActivityRange = "12m" | "30d" | "7d";

export interface UploadActivityPoint {
  label: string;
  uploads: number;
}

export interface RecentFileItem {
  id: number;
  name: string;
  type: FileItemType;
  size: number;
  uploadDate: Date;
}

export interface StorageBreakdownItem {
  label: string;
  count: number;
  sizeGb: number;
  percent: number;
  type: "document" | "image" | "video" | "audio" | "archive";
}

export const FILE_CATEGORIES: FileCategoryCardData[] = [
  {
    id: "documents",
    label: "Documents",
    count: 1390,
    sizeGb: 200,
    percent: 16,
    icon: "document",
    badgeClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    id: "images",
    label: "Images",
    count: 5678,
    sizeGb: 78,
    percent: 6,
    icon: "image",
    badgeClass: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
  {
    id: "videos",
    label: "Videos",
    count: 901,
    sizeGb: 522,
    percent: 42,
    icon: "video",
    badgeClass: "bg-red-500/10 text-red-600 dark:text-red-400",
  },
  {
    id: "others",
    label: "Others",
    count: 234,
    sizeGb: 112,
    percent: 9,
    icon: "folder",
    badgeClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
];

export const STORAGE_SEGMENTS: StorageSegment[] = [
  {
    label: "Videos",
    sizeGb: 522,
    colorClass: "bg-red-500",
    widthPercent: (522 / 2048) * 100,
  },
  {
    label: "Audio",
    sizeGb: 320,
    colorClass: "bg-violet-500",
    widthPercent: (320 / 2048) * 100,
  },
  {
    label: "Documents",
    sizeGb: 200,
    colorClass: "bg-blue-500",
    widthPercent: (200 / 2048) * 100,
  },
  {
    label: "Others",
    sizeGb: 112,
    colorClass: "bg-amber-500",
    widthPercent: (112 / 2048) * 100,
  },
  {
    label: "Photos",
    sizeGb: 78,
    colorClass: "bg-green-500",
    widthPercent: (78 / 2048) * 100,
  },
];

export const MONTHLY_FILE_TRANSFER: MonthlyTransferPoint[] = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
  { month: "July", desktop: 123, mobile: 95 },
  { month: "August", desktop: 298, mobile: 210 },
  { month: "September", desktop: 175, mobile: 150 },
  { month: "October", desktop: 290, mobile: 180 },
  { month: "November", desktop: 220, mobile: 160 },
  { month: "December", desktop: 310, mobile: 200 },
];

export const USER_UPLOAD_ACTIVITY: Record<
  UploadActivityRange,
  UploadActivityPoint[]
> = {
  "12m": [
    { label: "Jan", uploads: 48 },
    { label: "Feb", uploads: 131 },
    { label: "Mar", uploads: 94 },
    { label: "Apr", uploads: 156 },
    { label: "May", uploads: 87 },
    { label: "Jun", uploads: 132 },
    { label: "Jul", uploads: 64 },
    { label: "Aug", uploads: 148 },
    { label: "Sep", uploads: 102 },
    { label: "Oct", uploads: 121 },
    { label: "Nov", uploads: 76 },
    { label: "Dec", uploads: 139 },
  ],
  "30d": [
    { label: "1", uploads: 22 },
    { label: "3", uploads: 41 },
    { label: "5", uploads: 28 },
    { label: "7", uploads: 56 },
    { label: "9", uploads: 34 },
    { label: "11", uploads: 62 },
    { label: "13", uploads: 45 },
    { label: "15", uploads: 71 },
    { label: "17", uploads: 39 },
    { label: "19", uploads: 58 },
    { label: "21", uploads: 47 },
    { label: "23", uploads: 66 },
    { label: "25", uploads: 31 },
    { label: "27", uploads: 52 },
    { label: "29", uploads: 44 },
  ],
  "7d": [
    { label: "Mon", uploads: 18 },
    { label: "Tue", uploads: 32 },
    { label: "Wed", uploads: 24 },
    { label: "Thu", uploads: 41 },
    { label: "Fri", uploads: 35 },
    { label: "Sat", uploads: 12 },
    { label: "Sun", uploads: 9 },
  ],
};

export const INITIAL_RECENT_FILES: RecentFileItem[] = [
  {
    id: 1,
    name: "project-proposal.docx",
    type: "document",
    size: 2500000,
    uploadDate: new Date(2026, 7, 19),
  },
  {
    id: 2,
    name: "company-logo.png",
    type: "image",
    size: 1200000,
    uploadDate: new Date(2026, 7, 18),
  },
  {
    id: 3,
    name: "presentation.pptx",
    type: "document",
    size: 5600000,
    uploadDate: new Date(2026, 7, 16),
  },
  {
    id: 4,
    name: "budget.xlsx",
    type: "document",
    size: 980000,
    uploadDate: new Date(2026, 7, 14),
  },
  {
    id: 5,
    name: "product-video.mp4",
    type: "video",
    size: 158000000,
    uploadDate: new Date(2026, 7, 11),
  },
  {
    id: 6,
    name: "podcast-episode-12.mp3",
    type: "audio",
    size: 48200000,
    uploadDate: new Date(2026, 7, 9),
  },
  {
    id: 7,
    name: "brand-assets.zip",
    type: "archive",
    size: 86400000,
    uploadDate: new Date(2026, 7, 7),
  },
  {
    id: 8,
    name: "team-photo.jpg",
    type: "image",
    size: 3400000,
    uploadDate: new Date(2026, 7, 5),
  },
];

export const STORAGE_USAGE_BREAKDOWN: StorageBreakdownItem[] = [
  {
    label: "Documents",
    count: 1390,
    sizeGb: 200,
    percent: 16,
    type: "document",
  },
  {
    label: "Images",
    count: 5678,
    sizeGb: 78,
    percent: 6,
    type: "image",
  },
  {
    label: "Videos",
    count: 901,
    sizeGb: 522,
    percent: 42,
    type: "video",
  },
  {
    label: "Audio",
    count: 642,
    sizeGb: 320,
    percent: 26,
    type: "audio",
  },
  {
    label: "Others",
    count: 234,
    sizeGb: 112,
    percent: 9,
    type: "archive",
  },
];

export function formatFileSize(bytes: number): string {
  if (bytes === 0) {
    return "0 Bytes";
  }
  const units = ["Bytes", "KB", "MB", "GB", "TB"];
  const idx = Math.floor(Math.log(bytes) / Math.log(1024));
  const value = Number.parseFloat((bytes / Math.pow(1024, idx)).toFixed(2));
  return `${value} ${units[idx]}`;
}

export function inferFileType(filename: string): FileItemType {
  const lower = filename.toLowerCase();
  if (/\.(png|jpe?g|gif|webp|svg)$/.test(lower)) return "image";
  if (/\.(mp4|mov|webm|mkv)$/.test(lower)) return "video";
  if (/\.(mp3|wav|ogg|m4a)$/.test(lower)) return "audio";
  if (/\.(zip|tar|gz|rar|7z)$/.test(lower)) return "archive";
  if (/\.(docx?|xlsx?|pptx?|pdf|txt|csv|md)$/.test(lower)) return "document";
  return "other";
}
