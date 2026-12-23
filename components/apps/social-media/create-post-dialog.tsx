"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  CircleFadingPlus,
  Globe,
  ImageIcon,
  Lock,
  Plus,
  Users,
  Video,
  X,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { currentUser } from "@/data/social-media";
import { useSocialStore } from "./social-store";

export type PostTab = "text" | "image" | "video" | "status";
type Audience = "public" | "friends" | "private";

interface UploadedMedia {
  url: string;
  kind: "image" | "video";
  name: string;
}

const mediaMeta: Record<
  Exclude<PostTab, "text">,
  { label: string; accept: string; icon: React.ComponentType<{ className?: string }> }
> = {
  image: {
    label: "Add a photo to your post",
    accept: "image/*",
    icon: ImageIcon,
  },
  video: {
    label: "Add a video to your post",
    accept: "video/*",
    icon: Video,
  },
  status: {
    label: "Share a photo or video to your story",
    accept: "image/*,video/*",
    icon: CircleFadingPlus,
  },
};

const audienceItems: { value: Audience; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { value: "public", label: "Public", icon: Globe },
  { value: "friends", label: "Friends", icon: Users },
  { value: "private", label: "Only me", icon: Lock },
];

export function CreatePostDialog({
  open,
  onOpenChange,
  initialTab = "text",
  showTrigger = true,
  compact = false,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  initialTab?: PostTab;
  showTrigger?: boolean;
  compact?: boolean;
}) {
  const addPost = useSocialStore((state) => state.addPost);
  const [internalOpen, setInternalOpen] = React.useState(false);
  const [tab, setTab] = React.useState<PostTab>(initialTab);
  const [audience, setAudience] = React.useState<Audience>("public");
  const [text, setText] = React.useState("");
  const [media, setMedia] = React.useState<UploadedMedia | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const textInputRef = React.useRef<HTMLInputElement & HTMLTextAreaElement>(null);

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setTab(initialTab);
      setText("");
      setMedia(null);
      setAudience("public");
    }
    setInternalOpen(nextOpen);
    onOpenChange?.(nextOpen);
  };

  const isMediaTab = tab !== "text";
  const canSubmit = isMediaTab ? Boolean(media) : Boolean(text.trim());
  const UploadIcon = isMediaTab ? mediaMeta[tab].icon : ImageIcon;
  const currentAudience =
    audienceItems.find((item) => item.value === audience) ?? audienceItems[0];
  const AudienceIcon = currentAudience.icon;

  const handleFileSelect = (file?: File) => {
    if (!file) return;
    const kind = file.type.startsWith("video") ? "video" : "image";
    setMedia({
      url: URL.createObjectURL(file),
      kind,
      name: file.name,
    });
  };

  const handleSubmit = () => {
    if (!canSubmit) return;
    if (tab === "status") {
      toast.success("Story shared", {
        description: "Visible to your followers for 24 hours.",
      });
    } else if (tab === "text") {
      addPost({
        type: "text",
        text: text.trim(),
        caption: "",
      });
      toast.success("Post published");
    } else if (media) {
      addPost(
        media.kind === "video"
          ? { type: "video", videoSrc: media.url, caption: text.trim() }
          : { type: "image", image: media.url, caption: text.trim() }
      );
      toast.success("Post published");
    }
    handleOpenChange(false);
  };

  return (
    <Dialog open={open ?? internalOpen} onOpenChange={handleOpenChange}>
      {showTrigger && (
        <DialogTrigger
          render={
            compact ? (
              <Button size="icon" aria-label="Create post" />
            ) : (
              <Button className="w-full" />
            )
          }
        >
          <Plus />
          {!compact && "Create post"}
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-lg" initialFocus={textInputRef}>
        <DialogHeader>
          <DialogTitle>
            {tab === "status" ? "Share to your story" : "Create post"}
          </DialogTitle>
          <DialogDescription>
            {tab === "status"
              ? "Stories disappear from your profile after 24 hours."
              : "Share an update, photo or video with your followers."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Avatar className="size-9">
              <AvatarImage src={currentUser.avatar} alt="" />
              <AvatarFallback>TB</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">{currentUser.name}</p>
              <Select
                items={audienceItems.map((item) => ({
                  value: item.value,
                  label: item.label,
                }))}
                value={audience}
                onValueChange={(value) => {
                  if (value) setAudience(value as Audience);
                }}
              >
                <SelectTrigger
                  size="sm"
                  aria-label="Audience"
                  className="text-muted-foreground h-5 gap-1 border-0 bg-transparent p-0 text-xs shadow-none dark:bg-transparent dark:hover:bg-transparent [&_svg:not([class*='size-'])]:size-3"
                >
                  <SelectValue>
                    {() => (
                      <span className="flex items-center gap-1">
                        <AudienceIcon className="size-3" />
                        {currentAudience.label}
                      </span>
                    )}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent align="start" alignItemWithTrigger={false}>
                  <SelectGroup>
                    {audienceItems.map((item) => {
                      const ItemIcon = item.icon;
                      return (
                        <SelectItem key={item.value} value={item.value}>
                          <ItemIcon />
                          {item.label}
                        </SelectItem>
                      );
                    })}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Tabs
            value={tab}
            onValueChange={(nextValue) => {
              setTab(nextValue as PostTab);
              setMedia(null);
            }}
          >
            <TabsList className="w-full">
              <TabsTrigger value="text">Text</TabsTrigger>
              <TabsTrigger value="image">
                <ImageIcon />
                Photo
              </TabsTrigger>
              <TabsTrigger value="video">
                <Video />
                Video
              </TabsTrigger>
              <TabsTrigger value="status">
                <CircleFadingPlus />
                Story
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {tab === "status" ? (
            <Input
              ref={textInputRef}
              aria-label="Story caption"
              placeholder="Add a caption to your story..."
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
          ) : (
            <Textarea
              ref={textInputRef}
              aria-label="Post text"
              placeholder={
                isMediaTab ? "Write a caption..." : "What's on your mind?"
              }
              className={
                isMediaTab ? "min-h-20 resize-none" : "min-h-32 resize-none"
              }
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
          )}

          {isMediaTab && (
            <>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept={mediaMeta[tab].accept}
                onChange={(event) => {
                  handleFileSelect(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />
              {media ? (
                <div className="relative overflow-hidden rounded-lg border bg-black">
                  {media.kind === "video" ? (
                    <video
                      src={media.url}
                      className="aspect-video w-full object-cover"
                      controls
                    />
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={media.url}
                      alt={media.name}
                      className="aspect-video w-full object-cover"
                    />
                  )}
                  <Button
                    variant="secondary"
                    size="icon-xs"
                    aria-label="Remove media"
                    className="absolute top-2 right-2"
                    onClick={() => setMedia(null)}
                  >
                    <X />
                  </Button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="hover:bg-muted/50 flex w-full flex-col items-center gap-2 rounded-lg border border-dashed px-6 py-8 text-center transition-colors"
                >
                  <span className="bg-muted flex size-9 items-center justify-center rounded-full">
                    <UploadIcon className="text-muted-foreground size-4" />
                  </span>
                  <span className="text-sm font-medium">
                    {mediaMeta[tab].label}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    Click to browse your files
                  </span>
                </button>
              )}
            </>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)}>
            Cancel
          </Button>
          <Button disabled={!canSubmit} onClick={handleSubmit}>
            {tab === "status" ? "Share story" : "Post"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
