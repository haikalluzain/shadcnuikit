"use client";

import * as React from "react";
import { Check, ChevronsDown, Plus } from "lucide-react";
import { toast } from "sonner";
import {
  INITIAL_TEAM_MEMBERS,
  TEAM_ROLES,
  type TeamMember,
  type TeamRole,
} from "@/data/default-dashboard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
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
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function RoleSelector({
  value,
  onChange,
}: {
  value: TeamRole;
  onChange: (role: TeamRole) => void;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            className="shrink-0"
          />
        }
      >
        {value}
        <ChevronsDown className="text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64 p-0">
        <Command>
          <CommandInput placeholder="Select new role..." />
          <CommandList>
            <CommandEmpty>No role found.</CommandEmpty>
            <CommandGroup>
              {TEAM_ROLES.map((role) => (
                <CommandItem
                  key={role.value}
                  value={role.value}
                  onSelect={() => {
                    onChange(role.value);
                    setOpen(false);
                  }}
                  className="flex items-start gap-2 py-2"
                >
                  <div className="flex flex-1 flex-col gap-0.5">
                    <span className="text-sm font-medium leading-none">
                      {role.value}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {role.description}
                    </span>
                  </div>
                  {value === role.value && (
                    <Check className="mt-0.5 size-4 shrink-0" />
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

const ROLE_SELECT_ITEMS = TEAM_ROLES.map((r) => ({
  value: r.value,
  label: r.value,
}));

export function TeamMembersCard() {
  const [members, setMembers] = React.useState<TeamMember[]>(
    INITIAL_TEAM_MEMBERS
  );
  const [inviteOpen, setInviteOpen] = React.useState(false);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [role, setRole] = React.useState<TeamRole>("Viewer");

  const handleRoleChange = (memberId: string, newRole: TeamRole) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === memberId ? { ...m, role: newRole } : m))
    );
    toast.success(`Role updated to ${newRole}.`);
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail) {
      toast.error("Please provide both name and email.");
      return;
    }

    const initials = trimmedName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("");

    setMembers((prev) => [
      ...prev,
      {
        id: `tm-${Date.now()}`,
        name: trimmedName,
        email: trimmedEmail,
        avatar: "",
        initials: initials || "TM",
        role,
      },
    ]);

    toast.success(`Invitation sent to ${trimmedEmail}.`);
    setName("");
    setEmail("");
    setRole("Viewer");
    setInviteOpen(false);
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Team Members</CardTitle>
        <CardDescription>
          {members.length} {members.length === 1 ? "member" : "members"} with access
        </CardDescription>
        <CardAction>
          <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
            <DialogTrigger
              render={<Button type="button" variant="outline" />}
            >
              <Plus />
              Invite
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite Team Member</DialogTitle>
                <DialogDescription>
                  Add a collaborator to your workspace and assign their role.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleInvite} className="flex flex-col gap-4">
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="invite-name">Full name</FieldLabel>
                    <Input
                      id="invite-name"
                      placeholder="Alex Rivera"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="invite-email">Email address</FieldLabel>
                    <Input
                      id="invite-email"
                      type="email"
                      placeholder="alex@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </Field>
                  <Field>
                    <FieldLabel>Role</FieldLabel>
                    <Select
                      items={ROLE_SELECT_ITEMS}
                      value={role}
                      onValueChange={(val) => {
                        if (val) setRole(val as TeamRole);
                      }}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent alignItemWithTrigger={false}>
                        <SelectGroup>
                          {TEAM_ROLES.map((r) => (
                            <SelectItem key={r.value} value={r.value}>
                              {r.value}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                </FieldGroup>
                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setInviteOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">Send Invite</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </CardAction>
      </CardHeader>

      <CardContent className="divide-y">
        {members.map((member) => (
          <div
            key={member.id}
            className="flex min-w-0 items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <Avatar className="size-8 shrink-0">
                <AvatarImage
                  src={member.avatar || undefined}
                  alt={member.name}
                />
                <AvatarFallback className="text-xs font-medium">
                  {member.initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1 overflow-hidden">
                <p className="truncate text-sm font-medium">{member.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {member.email}
                </p>
              </div>
            </div>
            <RoleSelector
              value={member.role}
              onChange={(nextRole) => handleRoleChange(member.id, nextRole)}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
