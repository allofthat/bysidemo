import type { AssistantMessage, MessageFeedback, SendMessageInput } from './contracts/assistant';
import type { ServerConfigDTO } from './contracts/config';
import type { HomeDto, ProjectSummary, TodayTask } from './contracts/project';
import type {
  EntitlementsDto,
  RequestCodeResult,
  SessionDto,
  VerifyCodeInput,
} from './contracts/session';

/**
 * Граница frontend/backend. Экраны знают только этот интерфейс;
 * реализация (mock сейчас, HTTP по контрактам Backend-ТЗ позже) подменяется целиком.
 */
export interface AuthApi {
  requestCode(phone: string): Promise<RequestCodeResult>;
  verifyCode(input: VerifyCodeInput): Promise<void>;
  logout(): Promise<void>;
}

export interface SessionApi {
  /** Бросает ApiError('unauthorized'), если пользователь не вошёл. */
  getSession(): Promise<SessionDto>;
  getEntitlements(profileId: string): Promise<EntitlementsDto>;
}

export interface ProjectsApi {
  list(profileId: string): Promise<ProjectSummary[]>;
}

export interface HomeApi {
  get(projectId: string): Promise<HomeDto>;
  setTaskDone(projectId: string, taskId: string, done: boolean): Promise<void>;
  /** «Сделать»: создаёт задачу из совета дня. */
  acceptAdvice(projectId: string, adviceId: string): Promise<TodayTask>;
  /** «Не актуально». */
  dismissAdvice(projectId: string, adviceId: string): Promise<void>;
}

export interface AssistantApi {
  send(input: SendMessageInput): Promise<AssistantMessage>;
  sendFeedback(messageId: string, feedback: MessageFeedback): Promise<void>;
  /** «Сохранить как выбранный вариант» (ТЗ М03.3). */
  saveChoice(messageId: string): Promise<void>;
}

export interface ConfigApi {
  /** Публичная: нужна и до входа (язык, провайдеры входа). */
  get(): Promise<ServerConfigDTO>;
}

export interface ApiGateway {
  /** Источник данных: интерфейс показывает баннер демо-режима, если 'mock'. */
  readonly mode: 'mock' | 'http';
  config: ConfigApi;
  auth: AuthApi;
  session: SessionApi;
  projects: ProjectsApi;
  home: HomeApi;
  assistant: AssistantApi;
}
