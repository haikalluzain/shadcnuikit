"use client";

import * as React from "react";
import { Check, Plus, Send } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  CHAT_CONTACTS,
  INITIAL_CHAT_MESSAGES,
  type ChatContact,
  type ChatMessage,
} from "@/data/default-dashboard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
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
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export function ChatWidgetCard() {
  const [activeContact, setActiveContact] = React.useState<ChatContact>(
    CHAT_CONTACTS[0]!
  );
  const [messages, setMessages] = React.useState<ChatMessage[]>(
    INITIAL_CHAT_MESSAGES
  );
  const [draft, setDraft] = React.useState("");
  const [newChatOpen, setNewChatOpen] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages.length]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      { id: `msg-${Date.now()}`, sender: "user", text: trimmed },
    ]);
    setDraft("");
  };

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center">
        <div className="flex items-center gap-3">
          <Avatar className="size-8">
            <AvatarImage
              src={activeContact.avatar}
              alt={activeContact.name}
            />
            <AvatarFallback className="text-xs font-medium">
              {activeContact.initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm leading-none font-medium">
              {activeContact.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {activeContact.email}
            </p>
          </div>
        </div>
        <Dialog open={newChatOpen} onOpenChange={setNewChatOpen}>
          <DialogTrigger
            render={
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="ml-auto"
                aria-label="New message"
              />
            }
          >
            <Plus />
          </DialogTrigger>
          <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-md">
            <DialogHeader className="border-b px-4 py-3">
              <DialogTitle>New message</DialogTitle>
              <DialogDescription>
                Select a contact to start a conversation.
              </DialogDescription>
            </DialogHeader>
            <Command>
              <CommandInput placeholder="Search contacts..." />
              <CommandList>
                <CommandEmpty>No contacts found.</CommandEmpty>
                <CommandGroup>
                  {CHAT_CONTACTS.map((contact) => (
                    <CommandItem
                      key={contact.id}
                      value={`${contact.name} ${contact.email}`}
                      onSelect={() => {
                        setActiveContact(contact);
                        setNewChatOpen(false);
                        toast.success(`Switched chat to ${contact.name}`);
                      }}
                      className="flex items-center gap-3 py-2"
                    >
                      <Avatar className="size-8">
                        <AvatarImage
                          src={contact.avatar}
                          alt={contact.name}
                        />
                        <AvatarFallback>{contact.initials}</AvatarFallback>
                      </Avatar>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-sm font-medium">
                          {contact.name}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                          {contact.email}
                        </span>
                      </div>
                      {activeContact.id === contact.id && (
                        <Check className="size-4 shrink-0" />
                      )}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </DialogContent>
        </Dialog>
      </CardHeader>

      <CardContent
        ref={scrollRef}
        className="flex-1 overflow-y-auto overscroll-contain"
      >
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex w-max max-w-[75%] flex-col gap-2 rounded-lg px-3 py-2 text-sm",
                msg.sender === "user"
                  ? "ml-auto bg-primary text-primary-foreground"
                  : "bg-muted"
              )}
            >
              {msg.text}
            </div>
          ))}
        </div>
      </CardContent>

      <CardFooter>
        <form onSubmit={handleSend} className="flex w-full items-center gap-2">
          <Input
            id="message"
            placeholder="Type your message..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            autoComplete="off"
            className="flex-1"
          />
          <Button
            type="submit"
            size="icon"
            disabled={!draft.trim()}
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
