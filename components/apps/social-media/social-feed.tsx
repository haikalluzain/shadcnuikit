"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  BadgeCheck,
  Bookmark,
  EyeOff,
  Flag,
  Heart,
  Link2,
  MessageCircle,
  MoreHorizontal,
  Play,
  SearchIcon,
  Send,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { currentUser, likerAvatars, type SocialPost } from "@/data/social-media";
import { cn } from "@/lib/utils";
import { useSocialStore } from "./social-store";

function PostCard({ post }: { post: SocialPost }) {
  const {
    likedIds,
    savedIds,
    toggleLike,
    toggleSave,
    hidePost,
    unhidePost,
    addComment,
  } = useSocialStore();
  const [commentsOpen, setCommentsOpen] = React.useState(false);
  const [commentText, setCommentText] = React.useState("");
  const [likedComments, setLikedComments] = React.useState<string[]>([]);
  const [videoActive, setVideoActive] = React.useState(false);

  const isLiked = likedIds.includes(post.id);
  const isSaved = savedIds.includes(post.id);
  const initiallyLiked = post.id === "1";
  const displayLikes =
    post.likeCount + (isLiked ? 1 : 0) - (initiallyLiked ? 1 : 0);
  const commentCount = post.comments.length;

  const handleToggleSave = () => {
    toggleSave(post.id);
    toast.success(isSaved ? "Removed from saved" : "Post saved");
  };

  const handleCopyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#post-${post.id}`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard");
    } catch {
      toast.error("Could not copy the link");
    }
  };

  const handleAddComment = () => {
    const trimmed = commentText.trim();
    if (!trimmed) return;
    addComment(post.id, trimmed);
    setCommentText("");
    setCommentsOpen(true);
  };

  return (
    <Card id={`post-${post.id}`} className="gap-4">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={post.avatar} alt="" />
            <AvatarFallback>{post.username[0].toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="truncate text-sm font-medium">
                {post.username}
              </span>
              {post.verified && (
                <BadgeCheck
                  aria-label="Verified"
                  className="fill-primary text-primary-foreground size-3.5 shrink-0"
                />
              )}
            </div>
            <span className="text-muted-foreground text-xs">{post.timeAgo}</span>
          </div>
        </div>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="ghost" size="icon-sm" aria-label="Post options" />
              }
            >
              <MoreHorizontal />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleToggleSave}>
                <Bookmark />
                {isSaved ? "Remove from saved" : "Save post"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleCopyLink}>
                <Link2 />
                Copy link
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  hidePost(post.id);
                  toast("Post hidden", {
                    description: `You will see fewer posts like this from @${post.username}.`,
                    duration: 8000,
                    action: {
                      label: "Undo",
                      onClick: () => unhidePost(post.id),
                    },
                  });
                }}
              >
                <EyeOff />
                Hide post
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() =>
                  toast.success("Thanks for letting us know", {
                    description: "Our team will review this post.",
                  })
                }
              >
                <Flag />
                Report post
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-3">
        {post.type === "image" && post.image && (
          <div className="overflow-hidden rounded-lg border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image}
              alt=""
              className="aspect-video w-full object-cover"
            />
          </div>
        )}

        {post.type === "video" && (
          <div className="relative overflow-hidden rounded-lg border bg-black">
            {videoActive && post.videoSrc ? (
              <video
                src={post.videoSrc}
                poster={post.videoThumbnail}
                className="aspect-video w-full object-cover"
                autoPlay
                controls
                playsInline
              />
            ) : (
              <button
                type="button"
                aria-label="Play video"
                onClick={() => {
                  if (post.videoSrc) {
                    setVideoActive(true);
                  } else {
                    toast.info("Video stream unavailable offline", {
                      description: "Showing local preview thumbnail instead.",
                    });
                  }
                }}
                className="group relative block w-full"
              >
                {post.videoThumbnail ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={post.videoThumbnail}
                    alt=""
                    className="aspect-video w-full object-cover"
                  />
                ) : (
                  <div className="aspect-video w-full" />
                )}
                <span className="absolute inset-0 flex items-center justify-center bg-black/15">
                  <span className="bg-background/90 flex size-12 items-center justify-center rounded-full transition-transform group-hover:scale-105">
                    <Play className="ms-0.5 size-5 fill-current" />
                  </span>
                </span>
              </button>
            )}
          </div>
        )}

        {post.type === "text" && post.text && (
          <div className="bg-muted/50 rounded-lg border px-4 py-3">
            <p className="text-sm leading-relaxed whitespace-pre-line">
              {post.text}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="-ms-2 flex items-center">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={isLiked ? "Unlike" : "Like"}
              aria-pressed={isLiked}
              onClick={() => toggleLike(post.id)}
            >
              <Heart className={cn(isLiked && "fill-red-500 text-red-500")} />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Comments"
              aria-expanded={commentsOpen}
              onClick={() => setCommentsOpen((prev) => !prev)}
            >
              <MessageCircle />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Copy link"
              onClick={handleCopyLink}
            >
              <Send />
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            className="-me-2"
            aria-label={isSaved ? "Remove from saved" : "Save post"}
            aria-pressed={isSaved}
            onClick={handleToggleSave}
          >
            <Bookmark className={cn(isSaved && "fill-foreground")} />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex -space-x-1.5">
            {likerAvatars.map((avatar) => (
              <Avatar key={avatar} className="ring-card size-5 ring-2">
                <AvatarImage src={avatar} alt="" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            ))}
          </div>
          <span className="text-sm">
            <span className="font-medium tabular-nums">
              {displayLikes.toLocaleString("en-US")}
            </span>{" "}
            <span className="text-muted-foreground">
              {displayLikes === 1 ? "like" : "likes"}
            </span>
          </span>
        </div>

        {post.caption && (
          <p className="text-sm">
            <span className="me-1 font-medium">{post.username}</span>
            {post.caption}
          </p>
        )}

        {commentCount > 0 && (
          <button
            type="button"
            className="text-muted-foreground hover:text-foreground text-xs"
            onClick={() => setCommentsOpen((prev) => !prev)}
          >
            {commentsOpen
              ? "Hide comments"
              : commentCount === 1
                ? "View 1 comment"
                : `View all ${commentCount} comments`}
          </button>
        )}

        {commentsOpen && commentCount > 0 && (
          <ul className="space-y-3 border-t pt-3">
            {post.comments.map((comment) => {
              const commentLiked = likedComments.includes(comment.id);
              const commentLikes = comment.likes + (commentLiked ? 1 : 0);
              return (
                <li key={comment.id} className="flex gap-2.5">
                  <Avatar className="size-7">
                    <AvatarImage src={comment.avatar} alt="" />
                    <AvatarFallback>
                      {comment.username[0].toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm">
                      <span className="me-1.5 font-medium">
                        {comment.username}
                      </span>
                      {comment.text}
                    </p>
                    <div className="text-muted-foreground mt-0.5 flex items-center gap-3 text-xs">
                      <span>{comment.timeAgo}</span>
                      {commentLikes > 0 && (
                        <span className="tabular-nums">
                          {commentLikes} {commentLikes === 1 ? "like" : "likes"}
                        </span>
                      )}
                      <button
                        type="button"
                        className="hover:text-foreground font-medium"
                        onClick={() => setCommentText(`@${comment.username} `)}
                      >
                        Reply
                      </button>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    aria-label={commentLiked ? "Unlike comment" : "Like comment"}
                    aria-pressed={commentLiked}
                    onClick={() =>
                      setLikedComments((prev) =>
                        commentLiked
                          ? prev.filter((id) => id !== comment.id)
                          : [...prev, comment.id]
                      )
                    }
                  >
                    <Heart
                      className={cn(commentLiked && "fill-red-500 text-red-500")}
                    />
                  </Button>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>

      <CardFooter className="gap-2 border-t">
        <Avatar className="size-7">
          <AvatarImage src={currentUser.avatar} alt="" />
          <AvatarFallback>TB</AvatarFallback>
        </Avatar>
        <Input
          aria-label={`Comment on ${post.username}'s post`}
          placeholder="Add a comment..."
          className="h-8 flex-1 border-0 bg-transparent px-1 shadow-none focus-visible:ring-0 dark:bg-transparent"
          value={commentText}
          onChange={(event) => setCommentText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") handleAddComment();
          }}
        />
        <Button
          variant="ghost"
          size="sm"
          disabled={!commentText.trim()}
          onClick={handleAddComment}
        >
          Post
        </Button>
      </CardFooter>
    </Card>
  );
}

export function Feed() {
  const {
    posts,
    hasMore,
    view,
    query,
    savedIds,
    hiddenIds,
    loadMore,
    setQuery,
    setView,
  } = useSocialStore();

  const normalizedQuery = query.trim().toLowerCase();
  const visiblePosts = posts.filter((post) => {
    if (view === "saved") {
      if (!savedIds.includes(post.id)) return false;
    } else if (hiddenIds.includes(post.id)) {
      return false;
    }
    if (!normalizedQuery) return true;
    return [post.username, post.caption, post.text ?? ""].some((field) =>
      field.toLowerCase().includes(normalizedQuery)
    );
  });

  const heading =
    view === "saved" ? "Saved posts" : normalizedQuery ? "Search results" : null;

  return (
    <div className="space-y-4">
      {heading && (
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium">
            {heading}{" "}
            <span className="text-muted-foreground font-normal tabular-nums">
              {visiblePosts.length}
            </span>
          </p>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setQuery("");
              setView("feed");
            }}
          >
            Back to feed
          </Button>
        </div>
      )}

      {visiblePosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      {visiblePosts.length === 0 && (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed px-6 py-12 text-center">
          <span className="bg-muted flex size-10 items-center justify-center rounded-full">
            {view !== "saved" || normalizedQuery ? (
              <SearchIcon className="text-muted-foreground size-4" />
            ) : (
              <Bookmark className="text-muted-foreground size-4" />
            )}
          </span>
          <p className="text-sm font-medium">
            {view !== "saved" || normalizedQuery
              ? `No posts match “${query.trim()}”`
              : "No saved posts yet"}
          </p>
          <p className="text-muted-foreground text-xs">
            {view !== "saved" || normalizedQuery
              ? "Try a username or another word."
              : "Tap the bookmark on a post to keep it here."}
          </p>
        </div>
      )}

      {view === "feed" && !normalizedQuery && (
        <div className="pt-2 text-center">
          {hasMore ? (
            <Button variant="outline" onClick={loadMore}>
              Load more posts
            </Button>
          ) : (
            <p className="text-muted-foreground text-xs">
              You are all caught up.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
