export interface ContinueCourseItem {
  id: number;
  title: string;
  subtitle: string;
  progress: number;
  image: string;
}

export interface LearningPathItem {
  id: number;
  title: string;
  completedModules: number;
  totalModules: number;
  percentage: number;
}

export interface LeaderboardStudent {
  rank: number;
  name: string;
  initials: string;
  avatar?: string;
  points: number;
}

export interface ProgressBreakdownItem {
  key: "completed" | "in_progress" | "not_started";
  label: string;
  count: number;
  percentage: number;
  color: string;
}

export interface ActivitySlice {
  source: "mentoring" | "organization" | "planning";
  label: string;
  hours: number;
  color: string;
}

export interface MonthlyProgressPoint {
  month: string;
  progress: number;
}

export interface PopularCourseRow {
  id: number;
  name: string;
  category: "Web Development" | "Backend" | "Design";
  image: string;
  score: number;
  progress: number;
  started: boolean;
}

export type MyCourseStatus = "ongoing" | "done" | "paused";

export interface MyCourseItem {
  id: number;
  title: string;
  category: string;
  description: string;
  status: MyCourseStatus;
  progress: number;
  instructor: string;
  instructorAvatar?: string;
  logo: string;
}

export interface CourseModuleItem {
  id: number;
  title: string;
  duration: string;
  status: "completed" | "current" | "upcoming";
}

export const ACADEMY_WELCOME_STATS = [
  { id: "in_progress", label: "in progress", value: "12" },
  { id: "this_month", label: "this month", value: "48h" },
  { id: "certificates", label: "certificates", value: "3" },
  { id: "day_streak", label: "day streak", value: "5" },
] as const;

export const CONTINUE_COURSES: ContinueCourseItem[] = [
  {
    id: 1,
    title: "Introduction to React",
    subtitle: "Module 6 of 10 · Hooks in depth",
    progress: 60,
    image: "/images/tech/react.svg",
  },
  {
    id: 2,
    title: "Vue 3 Crash Course",
    subtitle: "Module 4 of 9 · Composition API",
    progress: 45,
    image: "/images/tech/vue.svg",
  },
];

export const LEARNING_PATHS: LearningPathItem[] = [
  {
    id: 1,
    title: "Full-Stack Developer",
    completedModules: 4,
    totalModules: 10,
    percentage: 40,
  },
  {
    id: 2,
    title: "UX Designer",
    completedModules: 7,
    totalModules: 12,
    percentage: 58,
  },
  {
    id: 3,
    title: "Data Analyst",
    completedModules: 2,
    totalModules: 8,
    percentage: 25,
  },
  {
    id: 4,
    title: "Cloud Engineer",
    completedModules: 1,
    totalModules: 6,
    percentage: 17,
  },
];

export const LEADERBOARD_STUDENTS: LeaderboardStudent[] = [
  { rank: 1, name: "Liam Smith", initials: "LS", avatar: "/avatars/toby.jpg", points: 5000 },
  { rank: 2, name: "Emma Brown", initials: "EB", avatar: "/avatars/hally.jpg", points: 4800 },
  { rank: 3, name: "Noah Johnson", initials: "NJ", avatar: "/avatars/jackson.jpg", points: 4600 },
  { rank: 4, name: "Olivia Davis", initials: "OD", avatar: "/avatars/sofia.jpg", points: 4400 },
  { rank: 5, name: "Sophia Miller", initials: "SM", points: 4150 },
];

export const STUDENT_SUCCESS_ROWS = [
  { label: "Total students", value: "1,500" },
  { label: "Passing students", ratio: "88.0%", value: "1,320" },
  { label: "Needs support", ratio: "12.0%", value: "180" },
  { label: "Average score", value: "78/100" },
  { label: "Previous term", value: "85%" },
];

export const PROGRESS_BREAKDOWN: ProgressBreakdownItem[] = [
  {
    key: "completed",
    label: "Completed",
    count: 18,
    percentage: 30,
    color: "var(--primary)",
  },
  {
    key: "in_progress",
    label: "In progress",
    count: 30,
    percentage: 50,
    color: "color-mix(in oklab, var(--primary) 55%, transparent)",
  },
  {
    key: "not_started",
    label: "Not started",
    count: 12,
    percentage: 20,
    color: "color-mix(in oklab, var(--primary) 22%, transparent)",
  },
];

export const ACTIVITY_BREAKDOWN: ActivitySlice[] = [
  {
    source: "mentoring",
    label: "Mentoring",
    hours: 65.2,
    color: "var(--primary)",
  },
  {
    source: "organization",
    label: "Organization",
    hours: 25,
    color: "color-mix(in oklab, var(--primary) 55%, transparent)",
  },
  {
    source: "planning",
    label: "Planning",
    hours: 9.8,
    color: "color-mix(in oklab, var(--primary) 22%, transparent)",
  },
];

export const MONTHLY_COURSE_PROGRESS: MonthlyProgressPoint[] = [
  { month: "Dec", progress: 32 },
  { month: "Jan", progress: 41 },
  { month: "Feb", progress: 38 },
  { month: "Mar", progress: 46 },
  { month: "Apr", progress: 52 },
  { month: "May", progress: 49 },
  { month: "Jun", progress: 58 },
  { month: "Jul", progress: 64 },
  { month: "Aug", progress: 61 },
  { month: "Sep", progress: 68 },
  { month: "Oct", progress: 70 },
  { month: "Nov", progress: 72.5 },
];

export const POPULAR_COURSES: PopularCourseRow[] = [
  {
    id: 1,
    name: "Introduction to React",
    category: "Web Development",
    image: "/images/tech/react.svg",
    score: 4.5,
    progress: 60,
    started: true,
  },
  {
    id: 2,
    name: "Angular Fundamentals",
    category: "Web Development",
    image: "/images/tech/angular.svg",
    score: 4.8,
    progress: 0,
    started: false,
  },
  {
    id: 3,
    name: "Vue 3 Crash Course",
    category: "Web Development",
    image: "/images/tech/vue.svg",
    score: 4.2,
    progress: 45,
    started: true,
  },
  {
    id: 4,
    name: "Node.js API Development",
    category: "Backend",
    image: "/images/tech/nodejs.svg",
    score: 4.6,
    progress: 0,
    started: false,
  },
  {
    id: 5,
    name: "UX Design with Figma",
    category: "Design",
    image: "/images/tech/figma.svg",
    score: 4.4,
    progress: 80,
    started: true,
  },
  {
    id: 6,
    name: "Svelte Project Development",
    category: "Web Development",
    image: "/images/tech/svelte.svg",
    score: 4.8,
    progress: 0,
    started: false,
  },
];

export const MY_COURSES: MyCourseItem[] = [
  {
    id: 1,
    title: "Angular",
    category: "Frontend Development",
    description:
      "Master Angular from the basics to building an advanced application with Firebase's Firestore.",
    status: "ongoing",
    progress: 45,
    instructor: "Brad Traversy",
    instructorAvatar: "/avatars/toby.jpg",
    logo: "/images/courses/angular.svg",
  },
  {
    id: 2,
    title: "CodeIgniter",
    category: "Backend Development",
    description:
      "Learn PHP CodeIgniter and understand working with MVC and HMVC from zero to hero.",
    status: "done",
    progress: 100,
    instructor: "InsideCode M",
    logo: "/images/courses/codeigniter.svg",
  },
  {
    id: 3,
    title: "Laravel",
    category: "Backend Development",
    description:
      "Build a RESTful API for a market system using Laravel and dominate the challenging RESTful skills.",
    status: "ongoing",
    progress: 10,
    instructor: "JuanD MeGon",
    instructorAvatar: "/avatars/jackson.jpg",
    logo: "/images/courses/laravel.svg",
  },
  {
    id: 4,
    title: "NodeJS",
    category: "Backend Development",
    description:
      "Dive deep under the hood of NodeJS. Learn V8, Express, the MEAN stack and core Javascript concepts.",
    status: "paused",
    progress: 18,
    instructor: "Anthony Alicea",
    instructorAvatar: "/avatars/toby.jpg",
    logo: "/images/courses/nodedotjs.svg",
  },
  {
    id: 5,
    title: "Sketch",
    category: "UI / UX Design",
    description:
      "Finally a comprehensive guide to using Sketch for designing mobile. Learn to design an app from A to Z.",
    status: "ongoing",
    progress: 40,
    instructor: "Joseph Angelo",
    logo: "/images/courses/sketch.svg",
  },
  {
    id: 6,
    title: "Bootstrap",
    category: "Web Design",
    description:
      "This tutorial has been prepared for anyone who has a basic knowledge of HTML and CSS to develop websites.",
    status: "done",
    progress: 100,
    instructor: "Janice Carroll",
    instructorAvatar: "/avatars/hally.jpg",
    logo: "/images/courses/bootstrap.svg",
  },
  {
    id: 7,
    title: "Firebase",
    category: "Backend Development",
    description:
      "Full-stack development with Angular, Firestore, Firebase Storage & Hosting and Firebase Cloud Functions.",
    status: "done",
    progress: 100,
    instructor: "Sara Perkins",
    instructorAvatar: "/avatars/sofia.jpg",
    logo: "/images/courses/firebase.svg",
  },
  {
    id: 8,
    title: "GitHub",
    category: "Version Control",
    description:
      "Go from complete novice to expert in Git and GitHub using step-by-step, no-assumptions learning.",
    status: "ongoing",
    progress: 55,
    instructor: "Sara Perkins",
    instructorAvatar: "/avatars/sofia.jpg",
    logo: "/images/courses/github.svg",
  },
];

export const COURSE_DETAIL_DATA = {
  title: "Mastering Illustration",
  poster: "/images/courses/illustration-poster.jpg",
  mentor: {
    name: "Simon Simorangkir",
    role: "Mentor • Illustrator at Google",
    avatar: "/avatars/jackson.jpg",
    initials: "S",
  },
  about:
    "Unlock your creative potential with our Beginner-Level Illustrator Course! Are you ready to embark on a journey into the world of digital art and design? Our Mastering Illustrator course is perfect for beginners looking to learn the ropes of Adobe Illustrator, the industry-standard vector graphics software. From crafting stunning graphics to bringing your artistic visions to life, this comprehensive course will guide you through every essential tool and technique. Whether you're an aspiring graphic designer, a creative professional looking to expand your skillset, or simply someone with a passion for digital art, this course is designed to take you from novice to confident illustrator. Join thousands of students who have transformed their creative abilities and started building impressive portfolios. With hands-on projects, step-by-step tutorials, and expert guidance, you'll master the fundamentals and beyond. Start your creative journey today and discover the endless possibilities of Adobe Illustrator!",
  suitFor: [
    "Anyone who wants to start their career & get paid for their illustration design skills.",
    "This course is for beginners, newbies & amateurs in the field of illustration field.",
    "For anyone that needs to add 'Illustration' to their portfolio.",
    "Aimed at people new to the world of illustration design.",
  ],
  progress: {
    percentage: 57,
    points: [
      { value: 25, reached: true },
      { value: 50, reached: true },
      { value: 75, reached: false },
      { value: 100, reached: false },
    ],
    message:
      "Great job! You are past the halfway mark of Mastering Illustration. Keep going to earn your certificate.",
  },
  modules: [
    {
      id: 1,
      title: "Introduction",
      duration: "20 min",
      status: "completed",
    },
    {
      id: 2,
      title: "Mastering Tools",
      duration: "1 hr 20 min",
      status: "completed",
    },
    {
      id: 3,
      title: "Mastering Adobe Illustrator",
      duration: "2 hr 10 min",
      status: "completed",
    },
    {
      id: 4,
      title: "Create Simple Shape",
      duration: "40 min",
      status: "completed",
    },
    {
      id: 5,
      title: "Typography",
      duration: "40 min",
      status: "current",
    },
    {
      id: 6,
      title: "Mastering Pen Tool",
      duration: "1 hr 40 min",
      status: "upcoming",
    },
    {
      id: 7,
      title: "Mastering Procreate",
      duration: "2 hr",
      status: "upcoming",
    },
  ] satisfies CourseModuleItem[],
};
