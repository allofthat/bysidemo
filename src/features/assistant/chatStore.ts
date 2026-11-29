import { create } from 'zustand';
import type { AssistantReply } from '@/shared/api/contracts/assistant';

export type ChatMessage =
  | { id: string; role: 'user'; text: string }
  | { id: string; role: 'assistant'; reply: AssistantReply; saveable: boolean };

interface ChatState {
  messages: ChatMessage[];
  /** Профиль, которому принадлежит диалог: чужой диалог не показывается после выхода или смены профиля. */
  ownerId: string | null;
  claim: (ownerId: string) => void;
  add: (message: ChatMessage) => void;
  /** «Новый диалог» (ТЗ М03.2). */
  reset: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  ownerId: null,
  claim: (ownerId) => set((state) => (state.ownerId === ownerId ? state : { ownerId, messages: [] })),
  add: (message) => set((state) => ({ messages: [...state.messages, message] })),
  reset: () => set({ messages: [] }),
}));
