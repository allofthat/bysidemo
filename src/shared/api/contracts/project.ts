import type { Money, SourceRef, ValueType } from './common';

/** Путь проекта (ТЗ М04). */
export type BusinessPath = 'business' | 'online_trade' | 'online_services' | 'it' | 'startup' | 'custom';

/** Роль в проекте (ТЗ М16.1). */
export type ProjectMemberRole = 'owner' | 'manager' | 'employee' | 'observer' | 'custom';

export interface ProjectSummary {
  id: string;
  name: string;
  path: BusinessPath;
  stageName: string;
  currency: string;
  memberRole: ProjectMemberRole;
}

export type StatKind =
  | 'budget'
  | 'spent'
  | 'remaining'
  | 'days_to_opening'
  | 'revenue_month'
  | 'profit_month'
  | 'cash_on_account'
  | 'team_load'
  | 'open_orders'
  | 'active_users'
  | 'monthly_revenue'
  | 'runway_months';

export type MetricValue =
  | { unit: 'money'; money: Money }
  | { unit: 'count'; value: number }
  | { unit: 'percent'; value: number }
  | { unit: 'days'; value: number }
  | { unit: 'months'; value: number };

export interface StatTile {
  kind: StatKind;
  value: MetricValue;
  valueType: ValueType;
  /** Изменение к прошлому периоду, %. */
  deltaPercent?: number;
  source?: SourceRef;
  /** Как посчитано — для кнопки «Как посчитано» у расчётных значений (ТЗ М00.6). */
  formulaHint?: string;
}

export type StageStatus = 'not_started' | 'in_progress' | 'done' | 'skipped';

/** Этапы приходят с сервера: интерфейс их не хранит (ТЗ М05.2). */
export interface RoadmapStage {
  id: string;
  name: string;
  status: StageStatus;
  progressPercent: number;
}

export interface TodayTask {
  id: string;
  title: string;
  /** Срок, ISO 8601 (дата). */
  dueDate: string;
  overdue: boolean;
  done: boolean;
}

export interface GoalProgress {
  id: string;
  title: string;
  progressPercent: number;
}

export type AttentionKind =
  | 'calendar_deadline'
  | 'analytics_deviation'
  | 'new_competitor'
  | 'law_change'
  | 'exchange_response'
  | 'investor_viewed'
  | 'new_message';

export interface AttentionItem {
  id: string;
  kind: AttentionKind;
  title: string;
}

export interface AdviceOfTheDay {
  id: string;
  text: string;
}

export interface HomeDto {
  projectId: string;
  stats: StatTile[];
  stages: RoadmapStage[];
  currentStageId: string;
  overallProgressPercent: number;
  today: TodayTask[];
  goals: GoalProgress[];
  /** Уже отсортированы по важности сервером (ТЗ М02.1). */
  attention: AttentionItem[];
  advice: AdviceOfTheDay | null;
  /** Если источник недоступен: дата актуальности сохранённых данных (ТЗ М00.4). */
  staleAsOf?: string;
}
