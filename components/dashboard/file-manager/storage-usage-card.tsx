import {
  FileArchiveIcon,
  FileTextIcon,
  FilmIcon,
  HardDriveIcon,
  ImageIcon,
  MusicIcon,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { STORAGE_USAGE_BREAKDOWN } from "@/data/file-manager";

function renderBreakdownIcon(
  type: "document" | "image" | "video" | "audio" | "archive"
) {
  switch (type) {
    case "document":
      return <FileTextIcon className="size-4" />;
    case "image":
      return <ImageIcon className="size-4" />;
    case "video":
      return <FilmIcon className="size-4" />;
    case "audio":
      return <MusicIcon className="size-4" />;
    case "archive":
      return <FileArchiveIcon className="size-4" />;
  }
}

export function StorageUsageCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Storage usage</CardTitle>
        <CardDescription>By file type</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="relative mx-auto w-44">
          <svg aria-hidden="true" className="w-full" viewBox="0 0 180 160">
            <path
              d="M 40.502525316941664 139.49747468305833 A 70 70 0 1 1 139.49747468305833 139.49747468305833"
              fill="none"
              stroke="var(--muted)"
              strokeLinecap="round"
              strokeWidth={12}
            />
            <path
              d="M 40.502525316941664 139.49747468305833 A 70 70 0 0 1 122.23770976707681 27.86522657180022"
              fill="none"
              stroke="var(--chart-primary)"
              strokeLinecap="round"
              strokeWidth={12}
            />
          </svg>
          <div className="absolute inset-x-0 top-9 flex flex-col items-center gap-1 text-center">
            <span className="bg-muted flex size-8 items-center justify-center rounded-full">
              <HardDriveIcon className="size-4" />
            </span>
            <span className="font-display text-lg tabular-nums">1,232 GB</span>
            <span className="text-muted-foreground text-xs">of 2 TB</span>
          </div>
        </div>

        <ul className="divide-y">
          {STORAGE_USAGE_BREAKDOWN.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md border">
                {renderBreakdownIcon(item.type)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-muted-foreground text-xs tabular-nums">
                  {item.count.toLocaleString("en-US")} files · {item.sizeGb} GB
                </p>
              </div>
              <span className="text-muted-foreground text-xs tabular-nums">
                {item.percent}%
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
