import type { ModuleId } from '@/shared/api/contracts/common';
import type { BusinessPath } from '@/shared/api/contracts/project';
import type { IconName } from '@/shared/ui/Icon';
import type { NavLabelKey } from '@/shared/i18n';

export interface NavNode {
  id: string;
  labelKey: NavLabelKey;
  module: ModuleId;
  /** Сегмент пути внутри области роли; '' — главная. */
  segment: string;
  icon?: IconName;
  /** Доступно в мини-приложениях Telegram и MAX (ТЗ М00.1, М35.4). */
  miniApp?: boolean;
  /** Показывать только проектам с этими путями (например, «Проверка идеи» — стартапу). */
  paths?: BusinessPath[];
  children?: NavNode[];
}

export interface RoleNav {
  tree: NavNode[];
  /** Идентификаторы узлов для слотов нижней панели (ТЗ М00.3): слева от «ИИ», справа от «ИИ». */
  mobileSlots: [string, string, string];
}
