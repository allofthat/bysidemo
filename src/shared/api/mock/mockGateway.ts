/**
 * MOCK-АДАПТЕР. Только для разработки интерфейса, пока нет backend-контрактов.
 * Все данные демонстрационные: названия начинаются с «Демо», суммы круглые,
 * цены и лимиты условные и НЕ являются бизнес-правилами продукта.
 * Интерфейс показывает баннер «Демо-режим», пока шлюз в режиме 'mock'.
 */
import { ApiError } from '../errors';
import type { ApiGateway } from '../gateway';
import type { AssistantMessage } from '../contracts/assistant';
import type { HomeDto, ProjectSummary, TodayTask } from '../contracts/project';
import type { ServerConfigDTO } from '../contracts/config';
import type { EntitlementsDto, SessionDto } from '../contracts/session';
import { useScenario } from './scenario';

export const MOCK_DEMO_CODE = '000000';
const SESSION_KEY = 'bv.mock.signedIn';

export interface MockOptions {
  /** Искусственная задержка, мс. В тестах 0. */
  latencyMs?: number;
  /** Условный лимит сообщений ИИ в демо. */
  assistantLimit?: number;
  startSignedIn?: boolean;
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const config: ServerConfigDTO = {
  configVersion: 'mock-1',
  locales: ['ru', 'be', 'kk', 'uz', 'ky', 'tg', 'hy', 'az'],
  authProviders: ['phone_sms'],
  features: { partnerClientBase: false, aiEmployeesAutonomous: false },
};

function buildSession(): SessionDto {
  const { age, investorStatus } = useScenario.getState();
  return {
    account: {
      id: 'demo-account',
      name: 'Демо-пользователь',
      locale: 'ru',
      isMinor: age !== 'adult',
      parentalConsentApproved: age === 'minor_consented',
    },
    profiles: [
      { id: 'demo-profile-entrepreneur', role: 'entrepreneur', status: 'active', verified: false, unreadNotifications: 0 },
      {
        id: 'demo-profile-investor',
        role: 'investor',
        status: investorStatus,
        verified: false,
        unreadNotifications: 0,
        ...(investorStatus === 'rejected' ? { rejectionReason: 'Демо-причина: не подтверждены реквизиты.' } : {}),
      },
    ],
  };
}

const projects: ProjectSummary[] = [
  {
    id: 'demo-business',
    name: 'Демо-проект: кофейня',
    path: 'business',
    stageName: 'Рынок и локация',
    currency: 'RUB',
    memberRole: 'owner',
  },
  {
    id: 'demo-startup',
    name: 'Демо-проект: сервис записи',
    path: 'startup',
    stageName: 'Проверка идеи',
    currency: 'RUB',
    memberRole: 'owner',
  },
];

const day = (offset: number) => new Date(Date.UTC(2026, 10, 28 + offset)).toISOString().slice(0, 10);

function buildHome(projectId: string): HomeDto {
  const startup = projectId === 'demo-startup';
  const stages = startup
    ? ['Фронт работ', 'Проверка идеи', 'Технологии', 'Команда и партнёры', 'Первая версия']
    : ['Идея', 'Рынок и локация', 'Спрос и конкуренты', 'Стратегия и бюджет', 'Регистрация и налоги'];
  return {
    projectId,
    currentStageId: 'stage-1',
    overallProgressPercent: 20,
    stages: stages.map((name, i) => ({
      id: `stage-${i}`,
      name,
      status: i === 0 ? 'done' : i === 1 ? 'in_progress' : 'not_started',
      progressPercent: i === 0 ? 100 : i === 1 ? 40 : 0,
    })),
    stats: startup
      ? [
          { kind: 'active_users', value: { unit: 'count', value: 100 }, valueType: 'fact' },
          { kind: 'monthly_revenue', value: { unit: 'money', money: { amount: 50000, currency: 'RUB' } }, valueType: 'fact' },
          { kind: 'runway_months', value: { unit: 'months', value: 6 }, valueType: 'calculation' },
        ]
      : [
          { kind: 'budget', value: { unit: 'money', money: { amount: 1000000, currency: 'RUB' } }, valueType: 'fact' },
          { kind: 'spent', value: { unit: 'money', money: { amount: 200000, currency: 'RUB' } }, valueType: 'fact' },
          {
            kind: 'remaining',
            value: { unit: 'money', money: { amount: 800000, currency: 'RUB' } },
            valueType: 'calculation',
            formulaHint: 'Демо-формула: бюджет минус потраченное.',
          },
          {
            kind: 'days_to_opening',
            value: { unit: 'days', value: 90 },
            valueType: 'estimate',
            source: { name: 'Демо-источник', checkedAt: '2026-11-15', methodology: 'Демо-пояснение: оценка по срокам этапов дорожной карты.' },
          },
        ],
    today: [
      { id: 'task-1', title: 'Демо-задача: сравнить два района', dueDate: day(-1), overdue: true, done: false },
      { id: 'task-2', title: 'Демо-задача: обновить бюджет запуска', dueDate: day(0), overdue: false, done: false },
      { id: 'task-3', title: 'Демо-задача: выбрать название', dueDate: day(0), overdue: false, done: true },
    ],
    goals: [
      { id: 'goal-1', title: 'Демо-цель: открыть точку', progressPercent: 20 },
      { id: 'goal-2', title: 'Демо-цель: набрать 100 подписчиков', progressPercent: 45 },
    ],
    attention: [
      { id: 'att-1', kind: 'calendar_deadline', title: 'Демо-срок: подать уведомление через 3 дня' },
      { id: 'att-2', kind: 'new_competitor', title: 'Демо-сигнал: рядом появилась новая точка' },
    ],
    advice: { id: 'advice-1', text: 'Демо-совет: запишите три вопроса к арендодателю до просмотра помещения.' },
  };
}

export function createMockGateway(options: MockOptions = {}): ApiGateway {
  const { latencyMs = 250, assistantLimit = 10, startSignedIn } = options;
  const homes = new Map<string, HomeDto>();
  let assistantUsed = 0;
  let messageSeq = 0;
  let taskSeq = 100;
  let signedIn = startSignedIn ?? (typeof localStorage !== 'undefined' && localStorage.getItem(SESSION_KEY) === '1');

  const delay = () => (latencyMs > 0 ? wait(latencyMs) : Promise.resolve());
  const requireAuth = () => {
    if (!signedIn) throw new ApiError('unauthorized', { status: 401 });
  };
  const homeOf = (projectId: string) => {
    let home = homes.get(projectId);
    if (!home) {
      home = buildHome(projectId);
      homes.set(projectId, home);
    }
    return home;
  };

  return {
    mode: 'mock',
    config: {
      async get() {
        await delay();
        return structuredClone(config);
      },
    },
    auth: {
      async requestCode() {
        await delay();
        return { resendAfterSeconds: 60, codeLength: MOCK_DEMO_CODE.length };
      },
      async verifyCode({ code }) {
        await delay();
        if (code !== MOCK_DEMO_CODE) throw new ApiError('validation', { status: 422 });
        signedIn = true;
        localStorage.setItem(SESSION_KEY, '1');
      },
      async logout() {
        await delay();
        signedIn = false;
        localStorage.removeItem(SESSION_KEY);
      },
    },
    session: {
      async getSession() {
        await delay();
        requireAuth();
        return buildSession();
      },
      async getEntitlements(): Promise<EntitlementsDto> {
        await delay();
        requireAuth();
        return {
          plan: 'free',
          limits: { assistantMessages: { used: assistantUsed, limit: assistantLimit } },
          assistantOffer: {
            feature: 'assistant_messages',
            options: [
              { kind: 'in_pro', period: 'month', price: { amount: 1000, currency: 'RUB' } },
              { kind: 'trial', trialDays: 10 },
            ],
          },
        };
      },
    },
    projects: {
      async list() {
        await delay();
        requireAuth();
        return structuredClone(projects);
      },
    },
    home: {
      async get(projectId) {
        await delay();
        requireAuth();
        if (!projects.some((p) => p.id === projectId)) throw new ApiError('not_found', { status: 404 });
        const scenario = useScenario.getState().home;
        if (scenario === 'error') throw new ApiError('server', { status: 503 });
        const home = structuredClone(homeOf(projectId));
        if (scenario === 'empty') return { ...home, stats: [], today: [], goals: [], attention: [], advice: null };
        if (scenario === 'stale') return { ...home, staleAsOf: '2026-11-01' };
        return home;
      },
      async setTaskDone(projectId, taskId, done) {
        await delay();
        requireAuth();
        const task = homeOf(projectId).today.find((t) => t.id === taskId);
        if (!task) throw new ApiError('not_found', { status: 404 });
        task.done = done;
      },
      async acceptAdvice(projectId, adviceId): Promise<TodayTask> {
        await delay();
        requireAuth();
        const home = homeOf(projectId);
        if (home.advice?.id !== adviceId) throw new ApiError('not_found', { status: 404 });
        const task: TodayTask = {
          id: `task-${++taskSeq}`,
          title: home.advice.text,
          dueDate: day(0),
          overdue: false,
          done: false,
        };
        home.today.push(task);
        home.advice = null;
        return structuredClone(task);
      },
      async dismissAdvice(projectId) {
        await delay();
        requireAuth();
        homeOf(projectId).advice = null;
      },
    },
    assistant: {
      async send(): Promise<AssistantMessage> {
        await delay();
        requireAuth();
        if (assistantUsed >= assistantLimit) throw new ApiError('paywall', { status: 402 });
        assistantUsed += 1;
        return {
          id: `msg-${++messageSeq}`,
          saveable: true,
          reply: {
            mode: 'ANSWER',
            text: 'Демо-режим: ИИ-помощник не подключён к серверу, поэтому этот ответ не содержит анализа вашего проекта.',
          },
        };
      },
      async sendFeedback() {
        await delay();
        requireAuth();
      },
      async saveChoice() {
        await delay();
        requireAuth();
      },
    },
  };
}
