import type { SourceRef } from './common';

/** Режимы ответа ИИ-помощника (ТЗ М03.3). */
export type AssistantReply =
  | { mode: 'ANSWER'; text: string }
  | { mode: 'ANSWER_WITH_SOURCE'; text: string; sources: SourceRef[] }
  | {
      mode: 'CALCULATION';
      text: string;
      rows: Array<{ label: string; value: string }>;
    }
  | { mode: 'CLARIFY'; text: string; quickReplies: string[] }
  | { mode: 'INSUFFICIENT_DATA'; text: string; missing: string[] }
  | {
      mode: 'CONFLICTING_SOURCES';
      text: string;
      variants: Array<{ source: SourceRef; value: string }>;
    }
  | { mode: 'OUT_OF_SCOPE'; text: string }
  | { mode: 'HANDOFF'; text: string; target: 'ai_employee' | 'expert' | 'exchange' };

export interface AssistantContext {
  /** Экран, с которого открыт помощник (ТЗ М00.3: «знает, с какого экрана»). */
  screenId: string;
  projectId?: string;
}

export interface SendMessageInput {
  text: string;
  context: AssistantContext;
}

export interface AssistantMessage {
  id: string;
  reply: AssistantReply;
  /** Ответ содержит вариант, который можно закрепить в проекте (ТЗ М03.3). */
  saveable?: boolean;
}

export type MessageFeedback = 'helpful' | 'not_helpful';
