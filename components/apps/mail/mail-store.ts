import { create } from "zustand";
import { initialMails, type MailItem } from "@/data/mail";

export type MailFolder =
  | "inbox"
  | "drafts"
  | "sent"
  | "junk"
  | "trash"
  | "archive";

interface MailState {
  mails: MailItem[];
  selectedMailId: string | null;
  activeFolder: MailFolder;
  activeCategory: string | null;
  setSelectedMailId: (id: string | null) => void;
  setActiveFolder: (folder: MailFolder) => void;
  setActiveCategory: (category: string | null) => void;
  markRead: (id: string, read: boolean) => void;
  moveMail: (id: string, folder: MailFolder) => void;
  toggleStar: (id: string) => void;
  toggleMute: (id: string) => void;
}

export const useMailStore = create<MailState>((set) => ({
  mails: initialMails.map((mail) => ({ ...mail, folder: mail.folder ?? "inbox" })),
  selectedMailId: initialMails[0]?.id ?? null,
  activeFolder: "inbox",
  activeCategory: null,
  setSelectedMailId: (id) => set({ selectedMailId: id }),
  setActiveFolder: (folder) =>
    set({ activeFolder: folder, activeCategory: null, selectedMailId: null }),
  setActiveCategory: (category) =>
    set({ activeCategory: category, selectedMailId: null }),
  markRead: (id, read) =>
    set((state) => ({
      mails: state.mails.map((mail) =>
        mail.id === id ? { ...mail, read } : mail
      ),
    })),
  moveMail: (id, folder) =>
    set((state) => ({
      mails: state.mails.map((mail) =>
        mail.id === id ? { ...mail, folder } : mail
      ),
      selectedMailId:
        state.selectedMailId === id ? null : state.selectedMailId,
    })),
  toggleStar: (id) =>
    set((state) => ({
      mails: state.mails.map((mail) =>
        mail.id === id ? { ...mail, starred: !mail.starred } : mail
      ),
    })),
  toggleMute: (id) =>
    set((state) => ({
      mails: state.mails.map((mail) =>
        mail.id === id ? { ...mail, muted: !mail.muted } : mail
      ),
    })),
}));
