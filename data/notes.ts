export interface NoteLabel {
  id: number;
  title: string;
  color: string;
}

export interface NoteChecklistItem {
  text: string;
  checked: boolean;
}

export interface NoteItem {
  id: number;
  title: string;
  type: "image" | "checklist" | "text";
  labels: number[];
  isArchived: boolean;
  image?: string;
  content?: string;
  html?: string;
  items?: NoteChecklistItem[];
}

export const LABEL_COLOR_SWATCHES = [
  "bg-red-500",
  "bg-orange-500",
  "bg-amber-500",
  "bg-yellow-500",
  "bg-lime-500",
  "bg-green-500",
  "bg-emerald-500",
  "bg-teal-500",
  "bg-cyan-500",
  "bg-blue-500",
  "bg-indigo-500",
] as const;

export const initialNoteLabels: NoteLabel[] = [
  { id: 1, title: "Family", color: "bg-pink-500" },
  { id: 2, title: "Tasks", color: "bg-purple-500" },
  { id: 3, title: "Personal", color: "bg-green-500" },
  { id: 4, title: "Meetings", color: "bg-cyan-500" },
  { id: 5, title: "Shopping", color: "bg-teal-500" },
  { id: 6, title: "Planning", color: "bg-orange-500" },
  { id: 7, title: "Travel", color: "bg-blue-500" },
];

export const initialNotes: NoteItem[] = [
  {
    id: 1,
    title: "New laptop setup",
    type: "image",
    labels: [3],
    isArchived: false,
    image: "/images/extra/image5.jpg",
    content:
      "Install the dev tools, sync dotfiles and move the photo library over before Friday.",
  },
  {
    id: 2,
    title: "Weekly grocery list",
    type: "checklist",
    labels: [3, 5],
    isArchived: false,
    items: [
      { text: "Organic vegetables", checked: true },
      { text: "Whole grain bread", checked: true },
      { text: "Greek yogurt", checked: false },
      { text: "Fresh fruits", checked: false },
      { text: "Chicken breast", checked: false },
      { text: "Quinoa", checked: true },
      { text: "Almond milk", checked: false },
    ],
  },
  {
    id: 3,
    title: "Project milestones",
    type: "text",
    labels: [2],
    isArchived: false,
    content:
      "Q1 Goals:\n- Launch beta version\n- Gather user feedback\n- Implement core features\n- Performance optimization\n- Security audit\n- Documentation update",
  },
  {
    id: 4,
    title: "VR game night",
    type: "image",
    labels: [1, 6],
    isArchived: false,
    image: "/images/extra/image3.jpg",
    content:
      "Friday at 8 PM. Charge both headsets and the controllers, and pick two co-op games.",
  },
  {
    id: 5,
    title: "Home renovation tasks",
    type: "checklist",
    labels: [2],
    isArchived: false,
    items: [
      { text: "Paint living room", checked: false },
      { text: "Replace kitchen faucet", checked: true },
      { text: "Fix bathroom tiles", checked: false },
      { text: "Install new light fixtures", checked: false },
    ],
  },
];
