import type { Metadata } from "next";
import { CourseListView } from "@/components/dashboard/academy/course-list-view";

export const metadata: Metadata = {
  title: "My Courses - Shadcn UI Kit",
  description:
    "Browse, filter, and resume your enrolled courses across frontend, backend, and design tracks.",
};

export default function CoursesPage() {
  return <CourseListView />;
}
