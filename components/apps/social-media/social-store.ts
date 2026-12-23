import { create } from "zustand";
import {
  currentUser,
  olderPostsData,
  postsData,
  reels,
  type SocialPost,
} from "@/data/social-media";

export type SocialView = "feed" | "saved";

export type NewSocialPostInput =
  | { type: "text"; text: string; caption: string }
  | { type: "image"; image: string; caption: string }
  | { type: "video"; videoSrc: string; caption: string };

interface SocialState {
  posts: SocialPost[];
  hasMore: boolean;
  view: SocialView;
  query: string;
  likedIds: string[];
  savedIds: string[];
  hiddenIds: string[];
  following: string[];
  viewedStories: string[];
  setView: (view: SocialView) => void;
  setQuery: (query: string) => void;
  loadMore: () => void;
  toggleLike: (id: string) => void;
  toggleSave: (id: string) => void;
  hidePost: (id: string) => void;
  unhidePost: (id: string) => void;
  toggleFollow: (username: string) => void;
  markStoryViewed: (id: string) => void;
  addComment: (postId: string, text: string) => void;
  addPost: (post: NewSocialPostInput) => void;
}

const toggleInList = (list: string[], item: string) =>
  list.includes(item) ? list.filter((entry) => entry !== item) : [...list, item];

export const useSocialStore = create<SocialState>((set) => ({
  posts: postsData,
  hasMore: true,
  view: "feed",
  query: "",
  likedIds: ["1"],
  savedIds: [],
  hiddenIds: [],
  following: ["gerardway"],
  viewedStories: reels.filter((story) => story.isRead).map((story) => story.id),
  setView: (view) => set({ view }),
  setQuery: (query) => set({ query }),
  loadMore: () =>
    set((state) => ({
      posts: [...state.posts, ...olderPostsData],
      hasMore: false,
    })),
  toggleLike: (id) =>
    set((state) => ({ likedIds: toggleInList(state.likedIds, id) })),
  toggleSave: (id) =>
    set((state) => ({ savedIds: toggleInList(state.savedIds, id) })),
  hidePost: (id) =>
    set((state) => ({
      hiddenIds: state.hiddenIds.includes(id)
        ? state.hiddenIds
        : [...state.hiddenIds, id],
    })),
  unhidePost: (id) =>
    set((state) => ({
      hiddenIds: state.hiddenIds.filter((entry) => entry !== id),
    })),
  toggleFollow: (username) =>
    set((state) => ({ following: toggleInList(state.following, username) })),
  markStoryViewed: (id) =>
    set((state) =>
      state.viewedStories.includes(id)
        ? state
        : { viewedStories: [...state.viewedStories, id] }
    ),
  addComment: (postId, text) =>
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: `${postId}-c${Date.now()}`,
                  username: currentUser.username,
                  avatar: currentUser.avatar,
                  text,
                  timeAgo: "Just now",
                  likes: 0,
                },
              ],
            }
          : post
      ),
    })),
  addPost: (post) =>
    set((state) => ({
      view: "feed",
      query: "",
      posts: [
        {
          ...post,
          id: `new-${Date.now()}`,
          username: currentUser.username,
          avatar: currentUser.avatar,
          verified: false,
          timeAgo: "Just now",
          likeCount: 0,
          comments: [],
        },
        ...state.posts,
      ],
    })),
}));
