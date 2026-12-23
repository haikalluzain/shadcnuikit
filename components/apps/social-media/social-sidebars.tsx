"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Bell,
  Bookmark,
  Home,
  MenuIcon,
  MessageCircle,
  Search,
  Settings,
  SparklesIcon,
  UserRound,
  X,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  currentUser,
  suggestedPeople,
  trendingArtists,
  type SuggestedPerson,
} from "@/data/social-media";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { CreatePostDialog } from "./create-post-dialog";
import { useSocialStore, type SocialView } from "./social-store";

const profileStats = [
  { label: "Posts", value: "128" },
  { label: "Followers", value: "4.2K" },
  { label: "Following", value: "312" },
];

const viewItems: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  view: SocialView;
}[] = [
  { icon: Home, label: "Feed", view: "feed" },
  { icon: Bookmark, label: "Saved", view: "saved" },
];

const shortcutLinks: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
  badge?: number;
}[] = [
  {
    icon: MessageCircle,
    label: "Messages",
    href: "/dashboard/apps/chat",
    badge: 5,
  },
  {
    icon: Bell,
    label: "Notifications",
    href: "/dashboard/pages/notifications",
  },
  { icon: UserRound, label: "Profile", href: "/dashboard/pages/profile" },
  { icon: Settings, label: "Settings", href: "/dashboard/pages/settings" },
];

const navItemClass =
  "flex h-8 w-full items-center gap-2.5 rounded-md px-2 text-sm transition-colors [&_svg]:size-4";

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const { view, query, savedIds, setView, setQuery } = useSocialStore();

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
        <Input
          aria-label="Search posts"
          placeholder="Search posts..."
          className="h-8 ps-8"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <nav className="space-y-0.5">
        {viewItems.map((item) => {
          const Icon = item.icon;
          const isActive = view === item.view;
          const count = item.view === "saved" ? savedIds.length : 0;
          return (
            <button
              key={item.view}
              type="button"
              aria-current={isActive ? "page" : undefined}
              onClick={() => {
                setView(item.view);
                onNavigate?.();
              }}
              className={cn(
                navItemClass,
                isActive
                  ? "bg-muted text-foreground font-medium"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              <Icon />
              {item.label}
              {count > 0 && (
                <span className="text-muted-foreground ms-auto text-xs tabular-nums">
                  {count}
                </span>
              )}
            </button>
          );
        })}

        {shortcutLinks.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                navItemClass,
                "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              <Icon />
              {item.label}
              {item.badge && (
                <span className="bg-primary text-primary-foreground ms-auto flex h-4.5 min-w-4.5 items-center justify-center rounded-full px-1 text-[10px] font-medium tabular-nums">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function ProfileHeader() {
  return (
    <div className="flex items-center gap-3">
      <Avatar className="size-10">
        <AvatarImage src={currentUser.avatar} alt="" />
        <AvatarFallback>TB</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <div className="truncate text-sm font-medium">{currentUser.name}</div>
        <div className="text-muted-foreground text-xs">
          @{currentUser.username}
        </div>
      </div>
    </div>
  );
}

function UpgradeCard() {
  const [visible, setVisible] = React.useState(true);
  if (!visible) return null;

  return (
    <Card size="sm" className="relative">
      <Button
        onClick={() => setVisible(false)}
        variant="ghost"
        size="icon-xs"
        aria-label="Dismiss"
        className="text-muted-foreground absolute top-2 right-2"
      >
        <X />
      </Button>
      <CardContent className="space-y-3">
        <span className="bg-muted flex size-8 items-center justify-center rounded-md">
          <SparklesIcon className="size-4" />
        </span>
        <div className="space-y-1">
          <p className="text-sm font-medium">Upgrade to Pro</p>
          <p className="text-muted-foreground text-xs">
            Get every dashboard, app and page in the full template.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setVisible(false)}>
            Dismiss
          </Button>
          <Button
            size="sm"
            nativeButton={false}
            render={
              <Link
                href="https://shadcnuikit.com/pricing"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            Go Pro
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function SocialMediaSidebar() {
  const isMobile = useIsMobile();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  if (isMobile) {
    return (
      <Card size="sm">
        <CardHeader className="flex items-center justify-between gap-3">
          <ProfileHeader />
          <div className="flex gap-1">
            <CreatePostDialog compact />
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    size="icon"
                    variant="outline"
                    aria-label="Open menu"
                  />
                }
              >
                <MenuIcon />
              </SheetTrigger>
              <SheetContent className="gap-0 p-4">
                <SheetHeader className="mb-4 p-0">
                  <SheetTitle>Menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    Feed views and shortcuts
                  </SheetDescription>
                </SheetHeader>
                <SidebarNav onNavigate={() => setMobileMenuOpen(false)} />
                <div className="mt-auto">
                  <UpgradeCard />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </CardHeader>
      </Card>
    );
  }

  return (
    <aside className="flex flex-col gap-4 overflow-y-auto p-0.5">
      <Card>
        <CardHeader>
          <ProfileHeader />
        </CardHeader>
        <CardContent className="space-y-4">
          <dl className="grid grid-cols-3 divide-x rounded-lg border">
            {profileStats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col-reverse px-2 py-2 text-center"
              >
                <dt className="text-muted-foreground text-xs">{stat.label}</dt>
                <dd className="text-sm font-medium tabular-nums">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
          <SidebarNav />
          <CreatePostDialog />
        </CardContent>
      </Card>
      <UpgradeCard />
    </aside>
  );
}

function PeopleListCard({
  title,
  people,
}: {
  title: string;
  people: SuggestedPerson[];
}) {
  const { following, toggleFollow } = useSocialStore();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {people.map((person) => {
            const handle = person.username.slice(1);
            const isFollowing = following.includes(handle);
            return (
              <li key={person.id} className="flex items-center gap-3">
                <Avatar className="size-9">
                  <AvatarImage src={person.avatar} alt="" />
                  <AvatarFallback>{person.name[0]}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{person.name}</p>
                  <p
                    className="text-muted-foreground truncate text-xs"
                    title={person.username}
                  >
                    {person.meta}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant={isFollowing ? "outline" : "secondary"}
                  aria-pressed={isFollowing}
                  onClick={() => {
                    toggleFollow(handle);
                    toast.success(
                      isFollowing
                        ? `Unfollowed ${person.username}`
                        : `Following ${person.username}`
                    );
                  }}
                >
                  {isFollowing ? "Following" : "Follow"}
                </Button>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}

export function AsideRight() {
  return (
    <aside className="hidden flex-col gap-4 overflow-y-auto p-0.5 lg:flex">
      <PeopleListCard title="Suggested for you" people={suggestedPeople} />
      <PeopleListCard title="Trending artists" people={trendingArtists} />
    </aside>
  );
}
