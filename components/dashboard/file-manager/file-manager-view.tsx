"use client";

import * as React from "react";
import { INITIAL_RECENT_FILES, inferFileType } from "@/data/file-manager";
import { FileUploadDialog } from "./file-upload-dialog";
import { ChartFileTransferCard } from "./monthly-file-transfer-card";
import { RecentFilesTable } from "./recent-files-table";
import { StorageUsageCard } from "./storage-usage-card";
import { FileManagerSummaryCards } from "./summary-cards";
import { UserUploadActivityCard } from "./user-upload-activity-card";

export function FileManagerView() {
  const [files, setFiles] = React.useState(INITIAL_RECENT_FILES);

  const handleUploadComplete = (uploadedFiles: File[]) => {
    const baseTime = Date.now();
    const entries = uploadedFiles.map((file, idx) => ({
      id: baseTime + idx,
      name: file.name,
      type: inferFileType(file.name),
      size: file.size || 245760,
      uploadDate: new Date(2026, 7, 20),
    }));
    setFiles((prev) => [...entries, ...prev]);
  };

  const handleDeleteFile = (id: number) => {
    setFiles((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="text-lg font-semibold tracking-tight">File Manager</h1>
        <FileUploadDialog onUploadComplete={handleUploadComplete} />
      </div>

      <FileManagerSummaryCards />

      <div className="gap-4 space-y-4 lg:grid lg:grid-cols-2 lg:space-y-0">
        <ChartFileTransferCard />
        <UserUploadActivityCard />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-2">
          <RecentFilesTable files={files} onDeleteFile={handleDeleteFile} />
        </div>
        <StorageUsageCard />
      </div>
    </div>
  );
}
