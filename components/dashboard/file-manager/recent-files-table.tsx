"use client";

import { format } from "date-fns";
import {
  ArchiveIcon,
  ChevronRightIcon,
  DownloadIcon,
  FileIcon,
  FileTextIcon,
  FilmIcon,
  ImageIcon,
  MoreHorizontalIcon,
  MusicIcon,
  Share2Icon,
  Trash2Icon,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  type FileItemType,
  formatFileSize,
  type RecentFileItem,
} from "@/data/file-manager";

function renderFileTypeIcon(type: FileItemType) {
  switch (type) {
    case "image":
      return <ImageIcon className="size-4" />;
    case "video":
      return <FilmIcon className="size-4" />;
    case "audio":
      return <MusicIcon className="size-4" />;
    case "archive":
      return <ArchiveIcon className="size-4" />;
    case "document":
      return <FileTextIcon className="size-4" />;
    default:
      return <FileIcon className="size-4" />;
  }
}

export function RecentFilesTable({
  files,
  onDeleteFile,
}: {
  files: RecentFileItem[];
  onDeleteFile: (id: number) => void;
}) {
  return (
    <Card id="recent-files" className="h-full">
      <CardHeader>
        <CardTitle>Recently Uploaded Files</CardTitle>
        <CardAction>
          <Button
            variant="outline"
            onClick={() => toast.info(`Showing ${files.length} recent files`)}
          >
            <span className="hidden lg:inline">View all</span>
            <ChevronRightIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col p-0 [&_[data-slot=table-container]]:flex-1">
        <Table className="min-w-[560px] [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
          <TableHeader className="bg-muted/40 [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground [&_tr]:border-t">
            <TableRow className="hover:bg-transparent">
              <TableHead>Name</TableHead>
              <TableHead className="w-32">Size</TableHead>
              <TableHead className="w-40">Upload Date</TableHead>
              <TableHead className="w-14">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {files.length > 0 ? (
              files.map((file) => (
                <TableRow key={file.id}>
                  <TableCell>
                    <a
                      href="#recent-files"
                      onClick={(e) => {
                        e.preventDefault();
                        toast.info(`Previewing ${file.name}`);
                      }}
                      className="hover:text-primary flex items-center gap-2 font-medium hover:underline"
                    >
                      <span className="text-muted-foreground">
                        {renderFileTypeIcon(file.type)}
                      </span>
                      <span className="truncate">{file.name}</span>
                    </a>
                  </TableCell>
                  <TableCell className="text-muted-foreground whitespace-nowrap tabular-nums">
                    {formatFileSize(file.size)}
                  </TableCell>
                  <TableCell className="text-muted-foreground whitespace-nowrap">
                    {format(file.uploadDate, "MMM d, yyyy")}
                  </TableCell>
                  <TableCell className="text-end">
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={<Button variant="ghost" size="icon-sm" />}
                      >
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontalIcon />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() =>
                            toast.success(`Downloading ${file.name}`)
                          }
                        >
                          <DownloadIcon />
                          <span>Download</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() =>
                            toast.success(`Share link copied for ${file.name}`)
                          }
                        >
                          <Share2Icon />
                          <span>Share</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => {
                            onDeleteFile(file.id);
                            toast.success(`Deleted ${file.name}`);
                          }}
                        >
                          <Trash2Icon />
                          <span>Delete</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-muted-foreground h-24 text-center"
                >
                  No files uploaded yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
