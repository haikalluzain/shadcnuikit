import type { Metadata } from "next";
import { CourseDetailView } from "@/components/dashboard/academy/course-detail-view";

export const metadata: Metadata = {
  title: "Course Detail - Shadcn UI Kit",
  description:
    "Interactive course player, study progress tracker, and module outline for Mastering Illustration.",
};

export default function CourseDetailPage() {
  return <CourseDetailView />;
}
