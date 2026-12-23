import { create } from "zustand";
import {
  initialChats,
  type ChatItem,
  type ChatMessage,
  type ChatUser,
} from "@/data/chats";

interface ChatState {
  chats: ChatItem[];
  selectedChat: ChatItem | null;
  showProfileSheet: boolean;
  showNewChatDialog: boolean;
  setSelectedChat: (chat: ChatItem | null) => void;
  toggleProfileSheet: (open: boolean) => void;
  toggleNewChatDialog: (open: boolean) => void;
  startChat: (user: ChatUser) => void;
  startGroup: (name: string, users: ChatUser[]) => void;
  openProfile: (chat: ChatItem) => void;
  deleteChat: (id: number) => void;
  deleteMessage: (messageId: number) => void;
  sendMessage: (content: string) => void;
  sendAudio: (url: string) => void;
  sendVideo: (url: string) => void;
  sendFile: (name: string, size: string, url: string) => void;
  sendImages: (images: string[], caption?: string) => void;
}

function appendMessage(
  state: ChatState,
  partial: Omit<ChatMessage, "id" | "own_message" | "read" | "time">,
  preview: string
): Partial<ChatState> {
  if (!state.selectedChat) return {};
  const chatId = state.selectedChat.id;
  const existingMessages = state.selectedChat.messages ?? [];
  const nextMessage: ChatMessage = {
    id: Math.max(0, ...existingMessages.map((m) => m.id)) + 1,
    own_message: true,
    read: false,
    time: new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    ...partial,
  };
  const lastText =
    state.selectedChat.type === "group" ? `You: ${preview}` : preview;
  const target = state.chats.find((c) => c.id === chatId);

  return {
    selectedChat: {
      ...state.selectedChat,
      last_message: lastText,
      messages: [...existingMessages, nextMessage],
    },
    chats: target
      ? [
          {
            ...target,
            last_message: lastText,
            status: "sent",
            date: nextMessage.time,
            messages: [...(target.messages ?? []), nextMessage],
          },
          ...state.chats.filter((c) => c.id !== chatId),
        ]
      : state.chats,
  };
}

export const useChatStore = create<ChatState>((set, get) => ({
  chats: initialChats,
  selectedChat: null,
  showProfileSheet: false,
  showNewChatDialog: false,

  setSelectedChat: (chat) =>
    set((state) => {
      if (!chat) return { selectedChat: null };
      const markRead = (item: ChatItem): ChatItem => ({
        ...item,
        messages: (item.messages ?? []).map((msg) =>
          msg.own_message || msg.read ? msg : { ...msg, read: true }
        ),
      });
      return {
        selectedChat: markRead(chat),
        chats: state.chats.map((c) => (c.id === chat.id ? markRead(c) : c)),
      };
    }),

  toggleProfileSheet: (open) => set({ showProfileSheet: open }),
  toggleNewChatDialog: (open) => set({ showNewChatDialog: open }),

  startChat: (user) =>
    set((state) => {
      const existing = state.chats.find(
        (c) => c.type !== "group" && c.user_id === user.id
      );
      if (existing) return { selectedChat: existing };
      const created: ChatItem = {
        id: Math.max(0, ...state.chats.map((c) => c.id)) + 1,
        type: "personal",
        user_id: user.id,
        user,
        last_message: "",
        messages: [],
      };
      return { chats: [created, ...state.chats], selectedChat: created };
    }),

  startGroup: (name, users) =>
    set((state) => {
      if (!name || users.length === 0) return state;
      const created: ChatItem = {
        id: Math.max(0, ...state.chats.map((c) => c.id)) + 1,
        type: "group",
        name,
        user_id: users[0].id,
        user: users[0],
        members: users.map((u) => u.id),
        users,
        last_message: "",
        messages: [],
      };
      return { chats: [created, ...state.chats], selectedChat: created };
    }),

  openProfile: (chat) => {
    get().setSelectedChat(chat);
    set({ showProfileSheet: true });
  },

  deleteChat: (id) =>
    set((state) => ({
      chats: state.chats.filter((c) => c.id !== id),
      selectedChat: state.selectedChat?.id === id ? null : state.selectedChat,
      showProfileSheet:
        state.selectedChat?.id !== id && state.showProfileSheet,
    })),

  deleteMessage: (messageId) =>
    set((state) => {
      if (!state.selectedChat) return state;
      const chatId = state.selectedChat.id;
      const nextMessages = (state.selectedChat.messages ?? []).filter(
        (m) => m.id !== messageId
      );
      return {
        selectedChat: { ...state.selectedChat, messages: nextMessages },
        chats: state.chats.map((c) =>
          c.id === chatId ? { ...c, messages: nextMessages } : c
        ),
      };
    }),

  sendMessage: (content) =>
    set((state) => appendMessage(state, { content, type: "text" }, content)),

  sendAudio: (url) =>
    set((state) =>
      appendMessage(state, { type: "sound", data: { path: url } }, "🎤 Voice message")
    ),

  sendVideo: (url) =>
    set((state) =>
      appendMessage(state, { type: "video", data: { path: url } }, "🎬 Video")
    ),

  sendFile: (name, size, url) =>
    set((state) =>
      appendMessage(
        state,
        { type: "file", data: { file_name: name, size, path: url } },
        `📎 ${name}`
      )
    ),

  sendImages: (images, caption) =>
    set((state) =>
      images.length === 0
        ? state
        : appendMessage(
            state,
            { type: "image", content: caption || undefined, data: { images } },
            caption || "📷 Photo"
          )
    ),
}));
