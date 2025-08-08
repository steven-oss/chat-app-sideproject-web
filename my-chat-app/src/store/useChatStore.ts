import { create } from "zustand";

interface ChatState {
  messages: { id: string; user: string; content: string }[];
  addMessage: (msg: { id: string; user: string; content: string }) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),
}));
