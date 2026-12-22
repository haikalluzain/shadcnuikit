"use client";

import * as React from "react";
import { CircleAlert, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function NotificationBanner() {
  const [visible, setVisible] = React.useState(true);

  if (!visible) return null;

  return (
    <div
      role="status"
      className="flex items-center gap-3 rounded-xl bg-card px-4 py-2.5 text-sm ring-1 ring-foreground/10"
    >
      <CircleAlert className="size-4 shrink-0 text-amber-500" />
      <p className="flex-1">
        You have information to submit in the{" "}
        <span className="font-medium">verification center</span>.
      </p>
      <Button
        variant="outline"
        onClick={() =>
          toast.info("Verification center opened for review.")
        }
      >
        Submit now
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setVisible(false)}
      >
        <span className="sr-only">Dismiss</span>
        <X />
      </Button>
    </div>
  );
}
