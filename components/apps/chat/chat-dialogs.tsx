"use client";

import * as React from "react";
import Link from "next/link";
import {
  FileSpreadsheet,
  FileText,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  PhoneOff,
  Search,
  Video,
} from "lucide-react";
import { toast } from "sonner";
import {
  generateAvatarFallback,
  type ChatItem,
  type ChatUser,
} from "@/data/chats";
import { cn } from "@/lib/utils";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useChatStore } from "@/components/apps/chat/chat-store";

export const ONLINE_STATUS_COLORS: Record<string, string> = {
  success: "bg-emerald-500",
  warning: "bg-yellow-500 dark:bg-yellow-700",
  danger: "bg-red-600 dark:bg-red-800",
};

export function CallDialog({
  user,
  video = false,
  trigger,
}: {
  user?: ChatUser;
  video?: boolean;
  trigger?: React.ReactElement;
}) {
  const name = user?.name ?? "Contact";
  return (
    <Drawer swipeDirection="down">
      <DrawerTrigger
        render={
          trigger ?? (
            <Button
              size="icon"
              variant="outline"
              aria-label={video ? "Start video call" : "Start voice call"}
            />
          )
        }
      >
        {trigger ? null : video ? <Video /> : <Phone />}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerTitle className="sr-only">
          {video ? "Video call" : "Voice call"}
        </DrawerTitle>
        <DrawerDescription className="sr-only">
          Calling {name}
        </DrawerDescription>
        <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-6 px-6 pt-6 pb-10">
          <div className="relative">
            <span className="bg-primary/10 absolute -inset-2 animate-ping rounded-full" />
            <Avatar className="border-background relative size-24 border-4 shadow-sm">
              {user?.avatar && <AvatarImage src={user.avatar} alt={name} />}
              <AvatarFallback className="text-2xl">
                {generateAvatarFallback(name)}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="space-y-1 text-center">
            <div className="text-lg font-semibold">{name}</div>
            <p className="text-muted-foreground text-sm">
              {video ? "Starting video call..." : "Calling..."}
            </p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <DrawerClose
              render={
                <Button
                  variant="destructive"
                  className="size-14 rounded-full"
                  aria-label="End call"
                />
              }
            >
              <PhoneOff className="size-5" />
            </DrawerClose>
            <span className="text-muted-foreground text-xs">End call</span>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export function ChatUserDropdown({
  chat,
  trigger,
}: {
  chat: ChatItem;
  trigger: React.ReactElement;
}) {
  const openProfile = useChatStore((s) => s.openProfile);
  const deleteChat = useChatStore((s) => s.deleteChat);
  const isGroup = chat.type === "group";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={trigger} />
      <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
        <DropdownMenuGroup>
          {!isGroup && (
            <>
              <DropdownMenuItem onClick={() => openProfile(chat)}>
                View profile
              </DropdownMenuItem>
              <DropdownMenuSeparator />
            </>
          )}
          <DropdownMenuItem
            variant="destructive"
            onClick={() => {
              deleteChat(chat.id);
              toast.success(isGroup ? "Group deleted" : "Chat deleted");
            }}
          >
            {isGroup ? "Delete group" : "Delete chat"}
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function NewChatDialog({
  contacts,
  open,
  onOpenChange,
}: {
  contacts: ChatUser[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const startChat = useChatStore((s) => s.startChat);
  const chats = useChatStore((s) => s.chats);
  const [query, setQuery] = React.useState("");

  const filtered = contacts.filter((c) =>
    c.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  const handleOpenChange = (isOpen: boolean) => {
    onOpenChange(isOpen);
    if (!isOpen) setQuery("");
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>New chat</DialogTitle>
        </DialogHeader>
        <div className="relative">
          <Search className="text-muted-foreground absolute start-2.5 top-1/2 size-3.5 -translate-y-1/2" />
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search contacts..."
            className="h-9 ps-8"
          />
        </div>
        <div className="-mx-2 max-h-80 overflow-y-auto">
          {filtered.length > 0 ? (
            filtered.map((contact) => (
              <button
                key={contact.id}
                type="button"
                onClick={() => {
                  startChat(contact);
                  handleOpenChange(false);
                }}
                className="hover:bg-muted flex w-full cursor-pointer items-center gap-3 rounded-md p-2 text-start"
              >
                <Avatar>
                  <AvatarImage src={contact.avatar} alt={contact.name} />
                  {contact.online_status && (
                    <AvatarBadge
                      className={ONLINE_STATUS_COLORS[contact.online_status]}
                    />
                  )}
                  <AvatarFallback>
                    {generateAvatarFallback(contact.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 grow">
                  <div className="truncate text-sm font-medium">
                    {contact.name}
                  </div>
                  <div className="text-muted-foreground truncate text-xs">
                    {contact.about ?? contact.email ?? contact.last_seen}
                  </div>
                </div>
                <span className="text-muted-foreground flex-none text-xs">
                  {chats.some(
                    (c) => c.type !== "group" && c.user_id === contact.id
                  )
                    ? "Open chat"
                    : "Start chat"}
                </span>
              </button>
            ))
          ) : (
            <div className="text-muted-foreground py-8 text-center text-sm">
              No contact found
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function CreateGroupDialog({
  contacts,
  open,
  onOpenChange,
}: {
  contacts: ChatUser[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const startGroup = useChatStore((s) => s.startGroup);
  const [groupName, setGroupName] = React.useState("");
  const [memberIds, setMemberIds] = React.useState<number[]>([]);

  const chosen = contacts.filter((c) => memberIds.includes(c.id));

  const handleOpenChange = (isOpen: boolean) => {
    onOpenChange(isOpen);
    if (!isOpen) {
      setGroupName("");
      setMemberIds([]);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create group</DialogTitle>
          <DialogDescription>
            Give your group a name and select the members you want to invite.
          </DialogDescription>
        </DialogHeader>
        <Input
          autoFocus
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
          placeholder="Group name"
          className="h-9"
        />
        <Command className="p-0 **:data-[slot=command-input-wrapper]:p-0">
          <CommandInput placeholder="Search user..." />
          <CommandList className="max-h-56">
            <CommandEmpty>No users found.</CommandEmpty>
            <CommandGroup className="px-0">
              {contacts.map((contact) => {
                const selected = memberIds.includes(contact.id);
                return (
                  <CommandItem
                    key={contact.id}
                    value={contact.name}
                    data-checked={selected}
                    onSelect={() =>
                      setMemberIds((prev) =>
                        selected
                          ? prev.filter((id) => id !== contact.id)
                          : [...prev, contact.id]
                      )
                    }
                    className="flex items-center"
                  >
                    <Avatar>
                      <AvatarImage src={contact.avatar} alt={contact.name} />
                      <AvatarFallback>
                        {generateAvatarFallback(contact.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="ms-2 min-w-0">
                      <p className="truncate text-sm leading-none font-medium">
                        {contact.name}
                      </p>
                      <p className="text-muted-foreground mt-1 truncate text-sm">
                        {contact.email}
                      </p>
                    </div>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
        <DialogFooter className="items-center sm:justify-between">
          {chosen.length > 0 ? (
            <AvatarGroup>
              {chosen.slice(0, 5).map((member) => (
                <Avatar key={member.id}>
                  <AvatarImage src={member.avatar} alt={member.name} />
                  <AvatarFallback>
                    {generateAvatarFallback(member.name)}
                  </AvatarFallback>
                </Avatar>
              ))}
              {chosen.length > 5 && (
                <AvatarGroupCount>+{chosen.length - 5}</AvatarGroupCount>
              )}
            </AvatarGroup>
          ) : (
            <p className="text-muted-foreground text-sm">
              Select members to add to this group.
            </p>
          )}
          <Button
            disabled={!groupName.trim() || chosen.length === 0}
            onClick={() => {
              startGroup(groupName.trim(), chosen);
              handleOpenChange(false);
            }}
          >
            Create group
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ProfileSectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h5 className="text-muted-foreground mb-2 text-xs font-medium tracking-wide uppercase">
      {children}
    </h5>
  );
}

function ContactInfoRow({
  icon: Icon,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      <div className="bg-muted text-muted-foreground flex size-8 flex-none items-center justify-center rounded-md">
        <Icon className="size-4" />
      </div>
      <div className="min-w-0 grow text-sm">{children}</div>
    </div>
  );
}

export function UserDetailSheet({ user }: { user?: ChatUser }) {
  const open = useChatStore((s) => s.showProfileSheet);
  const toggle = useChatStore((s) => s.toggleProfileSheet);

  if (!user) return null;

  return (
    <Sheet open={open} onOpenChange={toggle}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Profile</SheetTitle>
        </SheetHeader>
        <div className="overflow-y-auto px-4 pb-6">
          <div className="flex flex-col items-center pb-6 text-center">
            <Avatar className="mb-3 size-24">
              {user.avatar && <AvatarImage src={user.avatar} alt={user.name} />}
              {user.online_status && (
                <AvatarBadge
                  className={cn(
                    "size-5!",
                    ONLINE_STATUS_COLORS[user.online_status]
                  )}
                />
              )}
              <AvatarFallback className="text-2xl">
                {generateAvatarFallback(user.name)}
              </AvatarFallback>
            </Avatar>
            <h4 className="text-lg font-semibold">{user.name}</h4>
            <p className="mt-0.5 text-xs">
              {user.online_status === "success" ? (
                <span className="text-emerald-600 dark:text-emerald-400">
                  Online
                </span>
              ) : (
                <span className="text-muted-foreground">{user.last_seen}</span>
              )}
            </p>
            <div className="mt-4 grid w-full grid-cols-3 gap-2">
              <Button variant="outline" onClick={() => toggle(false)}>
                <MessageSquare />
                Message
              </Button>
              <CallDialog
                user={user}
                trigger={
                  <Button variant="outline">
                    <Phone />
                    Call
                  </Button>
                }
              />
              <CallDialog
                user={user}
                video
                trigger={
                  <Button variant="outline">
                    <Video />
                    Video
                  </Button>
                }
              />
            </div>
          </div>

          <div className="space-y-6">
            {user.about && (
              <section>
                <ProfileSectionTitle>About</ProfileSectionTitle>
                <p className="text-sm leading-relaxed">{user.about}</p>
              </section>
            )}

            {(user.phone || user.email || user.website || user.country) && (
              <section>
                <ProfileSectionTitle>Contact info</ProfileSectionTitle>
                <div className="divide-y rounded-lg border px-3">
                  {user.phone && (
                    <ContactInfoRow icon={Phone}>{user.phone}</ContactInfoRow>
                  )}
                  {user.email && (
                    <ContactInfoRow icon={Mail}>
                      <a
                        href={`mailto:${user.email}`}
                        className="block truncate hover:underline"
                      >
                        {user.email}
                      </a>
                    </ContactInfoRow>
                  )}
                  {user.website && (
                    <ContactInfoRow icon={Globe}>
                      <a
                        href={user.website}
                        target="_blank"
                        rel="noreferrer"
                        className="block truncate hover:underline"
                      >
                        {user.website}
                      </a>
                    </ContactInfoRow>
                  )}
                  {user.country && (
                    <ContactInfoRow icon={MapPin}>
                      {user.country}
                    </ContactInfoRow>
                  )}
                </div>
              </section>
            )}

            {user.medias && user.medias.length > 0 && (
              <section>
                <ProfileSectionTitle>Media</ProfileSectionTitle>
                <ScrollArea className="w-full">
                  <div className="flex gap-3 pb-3 *:shrink-0">
                    {user.medias.map((media, idx) =>
                      media.type === "image" && media.path ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          key={`${media.path}-${idx}`}
                          className="size-20 rounded-lg border object-cover"
                          src={media.path}
                          alt="Shared media"
                        />
                      ) : (
                        <div
                          key={idx}
                          className={cn(
                            "flex size-20 items-center justify-center rounded-lg",
                            media.type === "excel"
                              ? "bg-green-500/10 text-green-600 dark:text-green-400"
                              : media.type === "pdf"
                                ? "bg-red-500/10 text-red-600 dark:text-red-400"
                                : "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                          )}
                        >
                          {media.type === "excel" ? (
                            <FileSpreadsheet
                              className="size-7"
                              strokeWidth={1.5}
                            />
                          ) : (
                            <FileText className="size-7" strokeWidth={1.5} />
                          )}
                        </div>
                      )
                    )}
                  </div>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
              </section>
            )}

            {user.social_links && user.social_links.length > 0 && (
              <section>
                <ProfileSectionTitle>Social links</ProfileSectionTitle>
                <div className="flex flex-wrap items-center gap-2 *:shrink-0">
                  {user.social_links.map((link, idx) => (
                    <Button
                      key={idx}
                      variant="outline"
                      className="rounded-full"
                      size="icon-sm"
                      title={link.name}
                      nativeButton={false}
                      render={
                        <Link
                          href={link.url ?? "#"}
                          target="_blank"
                          rel="noreferrer"
                        />
                      }
                    >
                      <Globe />
                    </Button>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
