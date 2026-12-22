import {
  ArrowUpRightIcon,
  FileTextIcon,
  FilmIcon,
  FolderIcon,
  ImageIcon,
} from "lucide-react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FILE_CATEGORIES, STORAGE_SEGMENTS } from "@/data/file-manager";

function renderCategoryIcon(
  icon: "document" | "image" | "video" | "folder"
) {
  switch (icon) {
    case "document":
      return <FileTextIcon className="size-4" />;
    case "image":
      return <ImageIcon className="size-4" />;
    case "video":
      return <FilmIcon className="size-4" />;
    case "folder":
      return <FolderIcon className="size-4" />;
  }
}

export function FileManagerSummaryCards() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {FILE_CATEGORIES.map((category) => (
          <Card key={category.id}>
            <CardHeader>
              <CardTitle className="text-muted-foreground font-normal">
                {category.label}
              </CardTitle>
              <CardAction>
                <span
                  className={`flex size-8 items-center justify-center rounded-full ${category.badgeClass}`}
                >
                  {renderCategoryIcon(category.icon)}
                </span>
              </CardAction>
            </CardHeader>
            <CardContent className="space-y-1">
              <p className="flex items-baseline gap-1.5">
                <span className="font-display text-2xl tabular-nums">
                  {category.count.toLocaleString("en-US")}
                </span>
                <span className="text-muted-foreground text-xs">files</span>
              </p>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-muted-foreground tabular-nums">
                  <span className="text-foreground font-medium">
                    {category.sizeGb} GB
                  </span>{" "}
                  · {category.percent}% of used storage
                </span>
                <a
                  href="#recent-files"
                  className="text-muted-foreground hover:text-foreground inline-flex items-center gap-0.5 whitespace-nowrap"
                >
                  View more
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Storage</CardTitle>
          <CardDescription>1,232 GB used of 2 TB (60%)</CardDescription>
          <CardAction>
            <span className="text-muted-foreground text-xs">
              <span className="text-foreground font-medium tabular-nums">
                816 GB
              </span>{" "}
              free
            </span>
          </CardAction>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex h-2 gap-1">
            {STORAGE_SEGMENTS.map((segment) => (
              <span
                key={segment.label}
                className={`rounded-full ${segment.colorClass}`}
                style={{ width: `${segment.widthPercent}%` }}
              />
            ))}
            <span className="bg-muted flex-1 rounded-full" />
          </div>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {STORAGE_SEGMENTS.map((segment) => (
              <li
                key={segment.label}
                className="flex items-center gap-1.5 text-xs"
              >
                <span
                  className={`size-2 rounded-full ${segment.colorClass}`}
                />
                <span className="text-muted-foreground">{segment.label}</span>
                <span className="font-medium tabular-nums">
                  {segment.sizeGb} GB
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </>
  );
}
