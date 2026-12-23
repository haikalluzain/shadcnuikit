"use client";

import * as React from "react";
import { Heart, Pause, Play, PlusIcon, Volume2, VolumeX } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { currentUser, reels, type SocialStory } from "@/data/social-media";
import { cn } from "@/lib/utils";
import { CreatePostDialog } from "./create-post-dialog";
import { useSocialStore } from "./social-store";

function StoryViewer({
  stories,
  onStoryView,
}: {
  stories: SocialStory[];
  onStoryView: (id: string) => void;
}) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [isMuted, setIsMuted] = React.useState(true);
  const [progress, setProgress] = React.useState(0);
  const [likedIds, setLikedIds] = React.useState<string[]>([]);
  const elapsedRef = React.useRef(0);

  const currentStory = stories[currentIndex];
  const durationMs = (currentStory?.duration ?? 5) * 1000;

  const goToIndex = React.useCallback(
    (nextIndex: number) => {
      const safeIndex = Math.max(0, Math.min(stories.length - 1, nextIndex));
      elapsedRef.current = 0;
      setProgress(0);
      setCurrentIndex(safeIndex);
      const target = stories[safeIndex];
      if (target) onStoryView(target.id);
    },
    [onStoryView, stories]
  );

  React.useEffect(() => {
    if (!isPlaying || !currentStory) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;
      elapsedRef.current += delta;
      const pct = Math.min(100, (elapsedRef.current / durationMs) * 100);
      setProgress(pct);

      if (pct >= 100) {
        const nextIndex = currentIndex < stories.length - 1 ? currentIndex + 1 : 0;
        elapsedRef.current = 0;
        setProgress(0);
        setCurrentIndex(nextIndex);
        const nextStory = stories[nextIndex];
        if (nextStory) onStoryView(nextStory.id);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [currentIndex, currentStory, durationMs, isPlaying, onStoryView, stories]);

  if (!currentStory) return null;

  const isLiked = likedIds.includes(currentStory.id);

  return (
    <div className="relative isolate aspect-[9/16] max-h-[85vh] w-full overflow-hidden bg-black">
      {/* Progress bars */}
      <div className="absolute top-0 right-0 left-0 z-40 flex gap-1 p-2">
        {stories.map((story, idx) => {
          const width = idx < currentIndex ? 100 : idx === currentIndex ? progress : 0;
          return (
            <div
              key={`${story.id}-progress`}
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(width)}
              className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/30"
            >
              <div
                className="h-full bg-white"
                style={{ width: `${width}%` }}
              />
            </div>
          );
        })}
      </div>

      {/* Story media */}
      <div key={currentStory.id} className="absolute inset-0 bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={currentStory.src}
          alt={currentStory.title}
          className="absolute inset-0 size-full object-cover"
        />
      </div>

      {/* Top overlay */}
      <div className="absolute top-0 right-0 left-0 z-20 flex items-center gap-2 bg-gradient-to-b from-black/60 to-transparent p-4 pt-6 pe-24">
        <Avatar className="size-8 ring-2 ring-white/40">
          <AvatarImage src={currentStory.avatar} alt="" />
          <AvatarFallback>{currentStory.username[0]}</AvatarFallback>
        </Avatar>
        <span className="truncate text-sm font-medium text-white">
          {currentStory.username}
        </span>
      </div>

      {/* Controls (top right) */}
      <div className="absolute top-3 right-0 z-30 flex gap-2 p-2">
        <Button
          aria-label={isPlaying ? "Pause" : "Play"}
          className="rounded-full text-white hover:bg-white/10 hover:text-white"
          onClick={() => setIsPlaying((prev) => !prev)}
          size="icon"
          variant="ghost"
        >
          {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
        </Button>
        <Button
          aria-label={isMuted ? "Unmute" : "Mute"}
          className="rounded-full text-white hover:bg-white/10 hover:text-white"
          onClick={() => setIsMuted((prev) => !prev)}
          size="icon"
          variant="ghost"
        >
          {isMuted ? (
            <VolumeX className="size-4" />
          ) : (
            <Volume2 className="size-4" />
          )}
        </Button>
      </div>

      {/* Tap prev/next zone */}
      <button
        type="button"
        aria-label="Navigate story"
        className="absolute inset-0 z-10 flex cursor-pointer"
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          if (event.clientX - rect.left < rect.width / 2) {
            if (currentIndex > 0) goToIndex(currentIndex - 1);
          } else if (currentIndex < stories.length - 1) {
            goToIndex(currentIndex + 1);
          }
        }}
      >
        <span className="flex-1" />
        <span className="flex-1" />
      </button>

      {/* Bottom caption + like */}
      <div className="absolute right-0 bottom-0 left-0 z-20 flex items-end justify-between gap-3 bg-gradient-to-t from-black/60 to-transparent p-4">
        <div className="min-w-0 text-white">
          <h5 className="font-medium">{currentStory.title}</h5>
          <p className="text-sm opacity-80">{currentStory.description}</p>
        </div>
        <Button
          variant="secondary"
          size="icon"
          aria-label={isLiked ? "Unlike story" : "Like story"}
          aria-pressed={isLiked}
          className="relative z-30 shrink-0 rounded-full border-0 bg-white/20 text-white hover:bg-white/30"
          onClick={() =>
            setLikedIds((prev) =>
              isLiked
                ? prev.filter((id) => id !== currentStory.id)
                : [...prev, currentStory.id]
            )
          }
        >
          <Heart className={cn(isLiked && "fill-red-500 text-red-500")} />
        </Button>
      </div>
    </div>
  );
}

export function SocialMediaStories() {
  const { viewedStories, markStoryViewed } = useSocialStore();
  const [viewerOpen, setViewerOpen] = React.useState(false);
  const [createOpen, setCreateOpen] = React.useState(false);
  const [selectedStoryId, setSelectedStoryId] = React.useState<string | undefined>();

  const orderedStories = React.useMemo(() => {
    if (!selectedStoryId) return reels;
    const selected = reels.find((story) => story.id === selectedStoryId);
    if (!selected) return reels;
    return [selected, ...reels.filter((story) => story.id !== selectedStoryId)];
  }, [selectedStoryId]);

  return (
    <>
      <div className="-mx-1.5 flex w-[calc(100%+--spacing(3))] shrink-0 scroll-fade-x gap-3 overflow-x-auto overscroll-x-contain px-1.5 py-1.5 select-none [scrollbar-width:none]! [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          className="group flex w-16 shrink-0 flex-col items-center gap-1.5"
          onClick={() => setCreateOpen(true)}
        >
          <span className="relative">
            <Avatar className="size-12 lg:size-14">
              <AvatarImage src={currentUser.avatar} alt="" />
              <AvatarFallback>TB</AvatarFallback>
            </Avatar>
            <span className="bg-primary text-primary-foreground ring-background absolute -right-0.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full ring-2">
              <PlusIcon className="size-3" />
            </span>
          </span>
          <span className="text-muted-foreground group-hover:text-foreground max-w-16 truncate text-xs">
            Your story
          </span>
        </button>

        {reels.map((story) => {
          const isViewed = viewedStories.includes(story.id);
          return (
            <button
              key={story.id}
              type="button"
              onClick={() => {
                setSelectedStoryId(story.id);
                markStoryViewed(story.id);
                setViewerOpen(true);
              }}
              aria-label={`View ${story.username}'s story${isViewed ? "" : ", new"}`}
              className="group flex w-16 shrink-0 flex-col items-center gap-1.5"
            >
              <Avatar
                className={cn(
                  "size-12 outline-2 outline-offset-2 lg:size-14",
                  isViewed ? "outline-border" : "outline-primary"
                )}
              >
                <AvatarImage src={story.avatar} alt="" />
                <AvatarFallback>{story.username[0]}</AvatarFallback>
              </Avatar>
              <span
                className={cn(
                  "max-w-16 truncate text-xs",
                  isViewed
                    ? "text-muted-foreground"
                    : "text-foreground font-medium"
                )}
              >
                {story.username.split(" ")[0]}
              </span>
            </button>
          );
        })}
      </div>

      <CreatePostDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        initialTab="status"
        showTrigger={false}
      />

      <Dialog open={viewerOpen} onOpenChange={setViewerOpen}>
        <DialogContent
          showCloseButton={false}
          className="overflow-hidden border-0 bg-black p-0 sm:max-w-sm"
        >
          <DialogTitle className="sr-only">Stories</DialogTitle>
          {viewerOpen && (
            <StoryViewer
              key={selectedStoryId ?? "default"}
              stories={orderedStories}
              onStoryView={markStoryViewed}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
