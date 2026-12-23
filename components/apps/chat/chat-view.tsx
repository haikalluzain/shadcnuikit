"use client";

import * as React from "react";
import {
  ArrowLeft,
  Ellipsis,
  MessagesSquare,
  Plus,
  Search,
  Users,
} from "lucide-react";
import {
  generateAvatarFallback,
  initialContacts,
  type ChatItem,
  type ChatMessage,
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
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  BubbleGroup,
  ChatBubble,
  MessageStatusIcon,
} from "@/components/apps/chat/chat-bubbles";
import {
  CallDialog,
  ChatUserDropdown,
  CreateGroupDialog,
  NewChatDialog,
  ONLINE_STATUS_COLORS,
  UserDetailSheet,
} from "@/components/apps/chat/chat-dialogs";
import { ChatFooter } from "@/components/apps/chat/chat-footer";
import { useChatStore } from "@/components/apps/chat/chat-store";

function chatPreview(chat: ChatItem) {
  const last = chat.messages?.[chat.messages.length - 1];
  if (!last) {
    return {
      text: chat.last_message || "No messages yet",
      own: false,
      read: false,
    };
  }
  let text: string;
  switch (last.type) {
    case "image":
      text = last.content ? `📷 ${last.content}` : "📷 Photo";
      break;
    case "video":
      text = "🎬 Video";
      break;
    case "sound":
      text = "🎤 Voice message";
      break;
    case "file":
      text = `📎 ${last.data?.file_name ?? "File"}`;
      break;
    default:
      text = last.content ?? "";
  }
  if (chat.type === "group") {
    const first = last.own_message
      ? "You"
      : (chat.users?.find((u) => u.id === last.user_id)?.name.split(" ")[0] ??
        "");
    if (first) text = `${first}: ${text}`;
  }
  return { text, own: Boolean(last.own_message), read: Boolean(last.read) };
}

function ChatListItem({ chat, active }: { chat: ChatItem; active: boolean }) {
  const setSelectedChat = useChatStore((s) => s.setSelectedChat);
  const unread =
    chat.messages?.filter((m) => !m.read && !m.own_message).length ?? 0;
  const isGroup = chat.type === "group";
  const preview = chatPreview(chat);

  return (
    <div
      className={cn(
        "group/item hover:bg-muted/60 relative flex min-w-0 cursor-pointer items-center gap-3 px-(--card-spacing) py-3",
        active && "bg-muted"
      )}
      onClick={() => setSelectedChat(chat)}
    >
      {isGroup ? (
        <Avatar>
          {chat.image && <AvatarImage src={chat.image} alt={chat.name} />}
          <AvatarFallback className="bg-primary/10 text-primary">
            <Users className="size-4" />
          </AvatarFallback>
        </Avatar>
      ) : (
        <Avatar>
          <AvatarImage src={chat.user?.avatar} alt={chat.user?.name ?? ""} />
          {chat.user?.online_status && (
            <AvatarBadge
              className={ONLINE_STATUS_COLORS[chat.user.online_status]}
            />
          )}
          <AvatarFallback>
            {generateAvatarFallback(chat.user?.name)}
          </AvatarFallback>
        </Avatar>
      )}
      <div className="min-w-0 grow">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-medium">
            {isGroup ? chat.name : chat.user?.name}
          </span>
          <span
            className={cn(
              "flex-none text-xs",
              unread > 0
                ? "text-foreground font-medium"
                : "text-muted-foreground"
            )}
          >
            {chat.date}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {preview.own && (
            <MessageStatusIcon status={preview.read ? "read" : "sent"} />
          )}
          <span className="text-muted-foreground truncate text-start text-sm">
            {preview.text}
          </span>
          {unread > 0 && (
            <div className="bg-primary text-primary-foreground ms-auto flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-medium tabular-nums">
              {unread}
            </div>
          )}
        </div>
      </div>
      <div className="from-muted absolute end-0 top-0 bottom-0 flex items-center bg-linear-to-l from-50% px-4 opacity-0 group-hover/item:opacity-100">
        <ChatUserDropdown
          chat={chat}
          trigger={
            <Button
              size="icon-xs"
              variant="outline"
              className="rounded-full"
              aria-label="Chat options"
              onClick={(e) => e.stopPropagation()}
            >
              <Ellipsis />
            </Button>
          }
        />
      </div>
    </div>
  );
}

function ChatHeader({ chat }: { chat: ChatItem }) {
  const setSelectedChat = useChatStore((s) => s.setSelectedChat);
  const isGroup = chat.type === "group";
  const user = chat.user;

  return (
    <div className="flex justify-between gap-4 lg:px-4">
      <div className="flex gap-4">
        <Button
          size="icon"
          aria-label="Back to chats"
          variant="outline"
          className="flex size-10 p-0 lg:hidden"
          onClick={() => setSelectedChat(null)}
        >
          <ArrowLeft />
        </Button>
        {isGroup ? (
          <Avatar>
            {chat.image && <AvatarImage src={chat.image} alt={chat.name} />}
            <AvatarFallback className="bg-primary/10 text-primary">
              <Users className="size-4" />
            </AvatarFallback>
          </Avatar>
        ) : (
          <Avatar>
            <AvatarImage src={user?.avatar} alt={user?.name ?? ""} />
            {user?.online_status && (
              <AvatarBadge
                className={ONLINE_STATUS_COLORS[user.online_status]}
              />
            )}
            <AvatarFallback>
              {generateAvatarFallback(user?.name)}
            </AvatarFallback>
          </Avatar>
        )}
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold">
            {isGroup ? chat.name : user?.name}
          </span>
          {isGroup ? (
            <span className="text-muted-foreground text-xs">
              {chat.users?.length ?? 0} members
            </span>
          ) : user?.online_status === "success" ? (
            <span className="text-xs text-emerald-600 dark:text-emerald-400">
              Online
            </span>
          ) : (
            <span className="text-muted-foreground text-xs">
              {user?.last_seen}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {isGroup && chat.users && chat.users.length > 0 && (
          <AvatarGroup className="hidden lg:flex">
            {chat.users.slice(0, 3).map((member) => (
              <Avatar key={member.id} size="sm">
                <AvatarImage src={member.avatar} alt={member.name} />
                <AvatarFallback>
                  {generateAvatarFallback(member.name)}
                </AvatarFallback>
              </Avatar>
            ))}
            {chat.users.length > 3 && (
              <AvatarGroupCount>+{chat.users.length - 3}</AvatarGroupCount>
            )}
          </AvatarGroup>
        )}
        {!isGroup && (
          <div className="hidden lg:flex lg:gap-2">
            <CallDialog user={user} video />
            <CallDialog user={user} />
          </div>
        )}
        <ChatUserDropdown
          chat={chat}
          trigger={
            <Button size="icon" variant="ghost" aria-label="Chat options">
              <Ellipsis />
            </Button>
          }
        />
      </div>
    </div>
  );
}

function groupMessages(messages: ChatMessage[]): ChatMessage[][] {
  const groups: ChatMessage[][] = [];
  messages.forEach((msg) => {
    const prev = groups[groups.length - 1];
    if (
      prev &&
      Boolean(prev[0].own_message) === Boolean(msg.own_message) &&
      prev[0].user_id === msg.user_id
    ) {
      prev.push(msg);
    } else {
      groups.push([msg]);
    }
  });
  return groups;
}

export function ChatAppView() {
  const chats = useChatStore((s) => s.chats);
  const selectedChat = useChatStore((s) => s.selectedChat);
  const showNewChatDialog = useChatStore((s) => s.showNewChatDialog);
  const toggleNewChatDialog = useChatStore((s) => s.toggleNewChatDialog);

  const [query, setQuery] = React.useState("");
  const [groupOpen, setGroupOpen] = React.useState(false);
  const bottomRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "instant", block: "end" });
  }, [selectedChat?.id, selectedChat?.messages?.length]);

  const term = query.trim().toLowerCase();
  const visibleChats = chats.filter((chat) =>
    `${chat.name ?? chat.user?.name ?? ""} ${chat.last_message ?? ""}`
      .toLowerCase()
      .includes(term)
  );

  const isGroup = selectedChat?.type === "group";

  return (
    <div className="flex h-(--content-full-height) w-full gap-4">
      <Card className="w-full pb-0 lg:w-80 lg:shrink-0">
        <CardContent className="flex flex-1 flex-col overflow-hidden p-0">
          <div className="space-y-4 p-(--card-spacing)">
            <div className="flex items-center justify-between gap-2">
              <div className="text-base font-semibold">Chats</div>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="New conversation"
                    />
                  }
                >
                  <Plus />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuGroup>
                    <DropdownMenuItem onClick={() => toggleNewChatDialog(true)}>
                      New chat
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setGroupOpen(true)}>
                      Create group
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <InputGroup>
              <InputGroupAddon>
                <Search />
              </InputGroupAddon>
              <InputGroupInput
                type="text"
                placeholder="Search chats..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </InputGroup>
          </div>

          <ScrollArea className="min-h-0 min-w-0 flex-1 border-t [&>[data-slot=scroll-area-viewport]>div]:block!">
            <div className="divide-y">
              {visibleChats.length ? (
                visibleChats.map((chat) => (
                  <ChatListItem
                    key={chat.id}
                    chat={chat}
                    active={selectedChat?.id === chat.id}
                  />
                ))
              ) : (
                <div className="text-muted-foreground px-4 py-8 text-center text-sm">
                  No chats match &ldquo;{query}&rdquo;
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      <div className="min-w-0 flex-1">
        {!selectedChat ? (
          <div className="hidden h-full items-center justify-center lg:flex">
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <MessagesSquare />
                </EmptyMedia>
                <EmptyTitle>No chat selected</EmptyTitle>
                <EmptyDescription>
                  Select a conversation from the list to read and reply, or
                  start a new chat with one of your contacts.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent className="flex-row justify-center gap-2">
                <Button onClick={() => toggleNewChatDialog(true)}>
                  Start a new chat
                </Button>
              </EmptyContent>
            </Empty>
          </div>
        ) : (
          <div className="bg-background fixed inset-0 z-50 flex h-full flex-col p-4 lg:relative lg:z-10 lg:bg-transparent lg:p-0">
            <ChatHeader chat={selectedChat} />
            <div className="flex-1 overflow-y-auto lg:px-4">
              <div className="flex flex-col gap-6 py-6">
                {(selectedChat.messages ?? []).length === 0 && (
                  <div className="text-muted-foreground py-16 text-center text-sm">
                    No messages yet. Say hi 👋
                  </div>
                )}
                {groupMessages(selectedChat.messages ?? []).map((group, idx) => (
                  <BubbleGroup key={idx}>
                    {group.map((msg, mIdx) => (
                      <ChatBubble
                        key={msg.id}
                        message={msg}
                        sender={
                          isGroup && !msg.own_message && mIdx === 0
                            ? selectedChat.users?.find(
                                (u) => u.id === msg.user_id
                              )?.name
                            : undefined
                        }
                      />
                    ))}
                  </BubbleGroup>
                ))}
                <div ref={bottomRef} />
              </div>
            </div>
            <ChatFooter />
            {!isGroup && <UserDetailSheet user={selectedChat.user} />}
          </div>
        )}
      </div>

      <NewChatDialog
        contacts={initialContacts}
        open={showNewChatDialog}
        onOpenChange={toggleNewChatDialog}
      />
      <CreateGroupDialog
        contacts={initialContacts}
        open={groupOpen}
        onOpenChange={setGroupOpen}
      />
    </div>
  );
}
