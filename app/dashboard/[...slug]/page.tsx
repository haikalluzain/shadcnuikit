import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import { findNavItemByPath } from "@/config/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function DashboardPlaceholderPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const pathname = `/dashboard/${slug.join("/")}`;
  const navItem = findNavItemByPath(pathname);
  const Icon = navItem?.icon ?? Layers;
  const title =
    navItem?.title ??
    slug[slug.length - 1]
      ?.replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase()) ??
    "Dashboard Module";

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <h1 className="font-display text-lg font-semibold tracking-tight">
            {title}
          </h1>
          <Badge variant="outline">{navItem?.phase ?? "Scheduled"}</Badge>
        </div>

        <Button
          variant="outline"
          size="sm"
          render={<Link href="/dashboard/default" />}
          nativeButton={false}
        >
          <ArrowLeft data-icon="inline-start" />
          Back to Classic Dashboard
        </Button>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <div className="mb-1 flex size-10 items-center justify-center rounded-lg border bg-muted">
            <Icon className="size-5 text-foreground" />
          </div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>
            Route <code className="font-mono text-xs">{pathname}</code>
            {navItem ? ` · Section: ${navItem.group}` : ""}
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          This route is wired into the shared Shadcn UI Kit App Shell, Theme
          Customizer, and ⌘K Command Palette from Phase 1. Its dedicated widgets
          and data views are scheduled for {navItem?.phase ?? "a follow-up phase"}
          .
        </CardContent>
        <CardFooter>
          <Button
            size="sm"
            render={<Link href="/dashboard/default" />}
            nativeButton={false}
          >
            Return to Classic Dashboard
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
