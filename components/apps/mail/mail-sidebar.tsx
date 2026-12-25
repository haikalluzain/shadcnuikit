"use client";

import * as React from "react";
import {
  AlertCircle,
  Archive,
  ArchiveX,
  File,
  Inbox,
  Menu,
  MessagesSquare,
  Send,
  ShoppingCart,
  Trash2,
  UsersRound,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useMailStore, type MailFolder } from "./mail-store";

interface MailAccount {
  label: string;
  email: string;
  icon: React.ReactNode;
}

const MAIL_ACCOUNTS: MailAccount[] = [
  {
    label: "Alicia Koch",
    email: "test@example.com",
    icon: (
      <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <title>Vercel</title>
        <path d="M24 22.525H0l12-21.05 12 21.05z" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Toby Belhome",
    email: "toby@gmail.com",
    icon: (
      <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <title>Gmail</title>
        <path
          d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: "Alice Math",
    email: "alice@apple.com",
    icon: (
      <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <title>iCloud</title>
        <path
          d="M13.762 4.29a6.51 6.51 0 0 0-5.669 3.332 3.571 3.571 0 0 0-1.558-.36 3.571 3.571 0 0 0-3.516 3A4.918 4.918 0 0 0 0 14.796a4.918 4.918 0 0 0 4.92 4.914 4.93 4.93 0 0 0 .617-.045h14.42c2.305-.272 4.041-2.258 4.043-4.589v-.009a4.594 4.594 0 0 0-3.727-4.508 6.51 6.51 0 0 0-6.511-6.27z"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

interface FolderNavLink {
  id: MailFolder;
  title: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const FOLDER_LINKS: FolderNavLink[] = [
  { id: "inbox", title: "Inbox", label: "128", icon: Inbox },
  { id: "drafts", title: "Drafts", label: "9", icon: File },
  { id: "sent", title: "Sent", label: "", icon: Send },
  { id: "junk", title: "Junk", label: "23", icon: ArchiveX },
  { id: "trash", title: "Trash", label: "", icon: Trash2 },
  { id: "archive", title: "Archive", label: "", icon: Archive },
];

interface CategoryNavLink {
  id: string;
  title: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  dotClass: string;
}

const CATEGORY_LINKS: CategoryNavLink[] = [
  {
    id: "social",
    title: "Social",
    label: "972",
    icon: UsersRound,
    dotClass: "bg-indigo-400 dark:bg-indigo-700",
  },
  {
    id: "updates",
    title: "Updates",
    label: "342",
    icon: AlertCircle,
    dotClass: "bg-teal-400 dark:bg-teal-700",
  },
  {
    id: "forums",
    title: "Forums",
    label: "128",
    icon: MessagesSquare,
    dotClass: "bg-orange-400 dark:bg-orange-700",
  },
  {
    id: "shopping",
    title: "Shopping",
    label: "8",
    icon: ShoppingCart,
    dotClass: "bg-lime-400 dark:bg-lime-700",
  },
  {
    id: "promotions",
    title: "Promotions",
    label: "21",
    icon: Archive,
    dotClass: "bg-pink-400 dark:bg-pink-700",
  },
];

function AccountSwitcher({ isCollapsed }: { isCollapsed: boolean }) {
  const [selectedEmail, setSelectedEmail] = React.useState(MAIL_ACCOUNTS[0].email);
  const selectedAccount =
    MAIL_ACCOUNTS.find((a) => a.email === selectedEmail) ?? MAIL_ACCOUNTS[0];

  return (
    <Select
      items={MAIL_ACCOUNTS.map((a) => ({ value: a.email, label: a.label }))}
      value={selectedEmail}
      onValueChange={(value) => {
        if (value) setSelectedEmail(value);
      }}
    >
      <SelectTrigger
        className={cn(
          "hover:bg-accent/70! bg-background! flex w-full items-center gap-2 border-transparent [&_svg]:size-4 [&_svg]:shrink-0",
          isCollapsed &&
            "flex size-9 shrink-0 items-center justify-center p-0 [&_svg:last-child]:hidden"
        )}
        aria-label="Select account"
      >
        <SelectValue>
          {() => (
            <span className="flex min-w-0 items-center gap-2 truncate">
              {selectedAccount.icon}
              <span className={cn("truncate", isCollapsed && "hidden")}>
                {selectedAccount.label}
              </span>
            </span>
          )}
        </SelectValue>
      </SelectTrigger>
      <SelectContent align="start" alignItemWithTrigger={false}>
        <SelectGroup>
          {MAIL_ACCOUNTS.map((account) => (
            <SelectItem key={account.email} value={account.email}>
              <span className="[&_svg]:text-foreground flex items-center gap-3 [&_svg]:size-4 [&_svg]:shrink-0">
                {account.icon}
                {account.email}
              </span>
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

function NavSection({
  isCollapsed,
  onSelect,
}: {
  isCollapsed: boolean;
  onSelect?: () => void;
}) {
  const {
    activeFolder,
    activeCategory,
    setActiveFolder,
    setActiveCategory,
  } = useMailStore();

  const renderItem = ({
    key,
    title,
    label,
    icon: Icon,
    dotClass,
    isActive,
    onClick,
  }: {
    key: string;
    title: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    dotClass?: string;
    isActive: boolean;
    onClick: () => void;
  }) => {
    const variant = isActive ? "default" : "ghost";
    if (isCollapsed) {
      return (
        <Tooltip key={key}>
          <TooltipTrigger
            render={
              <button
                type="button"
                onClick={onClick}
                className={cn(
                  buttonVariants({ variant, size: "icon" }),
                  "size-9",
                  isActive &&
                    "dark:bg-muted dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-white"
                )}
              />
            }
          >
            {dotClass ? (
              <span className={cn("size-3 rounded-full", dotClass)} />
            ) : (
              <Icon className="size-4" />
            )}
            <span className="sr-only">{title}</span>
          </TooltipTrigger>
          <TooltipContent side="right" className="flex items-center gap-4">
            {title}
            {label && <span className="ml-auto opacity-70">{label}</span>}
          </TooltipContent>
        </Tooltip>
      );
    }

    return (
      <button
        key={key}
        type="button"
        onClick={onClick}
        className={cn(
          buttonVariants({ variant, size: "sm" }),
          isActive &&
            "dark:bg-muted dark:text-white dark:hover:bg-muted dark:hover:text-white",
          "flex justify-start gap-3"
        )}
      >
        {dotClass ? (
          <span className={cn("size-3 shrink-0 rounded-full", dotClass)} />
        ) : (
          <Icon className="size-4 shrink-0" />
        )}
        <span>{title}</span>
        {label && (
          <Badge
            variant={isActive ? "default" : "outline"}
            className="ml-auto"
          >
            {label}
          </Badge>
        )}
      </button>
    );
  };

  return (
    <>
      <div
        data-collapsed={isCollapsed}
        className="group flex flex-col gap-4 py-2"
      >
        <nav className="grid gap-1 px-2 group-data-[collapsed=true]:justify-center">
          {FOLDER_LINKS.map((link) =>
            renderItem({
              key: link.id,
              title: link.title,
              label: link.label,
              icon: link.icon,
              isActive: activeFolder === link.id && activeCategory === null,
              onClick: () => {
                setActiveFolder(link.id);
                onSelect?.();
              },
            })
          )}
        </nav>
      </div>
      <Separator />
      <div
        data-collapsed={isCollapsed}
        className="group flex flex-col gap-4 py-2"
      >
        <nav className="grid gap-1 px-2 group-data-[collapsed=true]:justify-center">
          {CATEGORY_LINKS.map((link) =>
            renderItem({
              key: link.id,
              title: link.title,
              label: link.label,
              icon: link.icon,
              dotClass: link.dotClass,
              isActive: activeCategory === link.id,
              onClick: () => {
                setActiveCategory(link.id);
                onSelect?.();
              },
            })
          )}
        </nav>
      </div>
    </>
  );
}

export function MailSidebar({ isCollapsed }: { isCollapsed: boolean }) {
  return (
    <div className="flex h-full flex-col">
      <div
        className={cn(
          "flex h-[52px] shrink-0 items-center justify-center",
          !isCollapsed && "px-2"
        )}
      >
        <AccountSwitcher isCollapsed={isCollapsed} />
      </div>
      <Separator />
      <NavSection isCollapsed={isCollapsed} />
    </div>
  );
}

export function MailMobileNav() {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" aria-label="Open mail navigation" />
        }
      >
        <Menu className="size-4" />
      </SheetTrigger>
      <SheetContent side="left" className="w-72 gap-0 overflow-auto p-0">
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <div className="flex h-[52px] items-center justify-center px-2">
          <AccountSwitcher isCollapsed={false} />
        </div>
        <Separator />
        <NavSection isCollapsed={false} onSelect={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
