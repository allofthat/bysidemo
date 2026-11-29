import type { ProfileRole } from '@/shared/api/contracts/session';
import type { BusinessPath } from '@/shared/api/contracts/project';
import type { Platform } from '@/shared/platform/platform';
import { NAV_BY_ROLE } from './config';
import { isModuleImplemented } from './modules';
import type { NavNode } from './types';

/** Оставляет только реализованные узлы (и для мини-приложений только разрешённые). */
export function visibleTree(nodes: NavNode[], miniApp: boolean, path?: BusinessPath): NavNode[] {
  const result: NavNode[] = [];
  for (const node of nodes) {
    if (node.children) {
      const children = visibleTree(node.children, miniApp, path);
      if (children.length > 0) result.push({ ...node, children });
      continue;
    }
    if (!isModuleImplemented(node.module)) continue;
    if (miniApp && !node.miniApp) continue;
    if (node.paths && (!path || !node.paths.includes(path))) continue;
    result.push(node);
  }
  return result;
}

export function resolveNav(role: ProfileRole, platform: Platform, path?: BusinessPath) {
  const config = NAV_BY_ROLE[role];
  const tree = visibleTree(config.tree, platform !== 'web', path);
  const flat = tree.flatMap((node) => node.children ?? [node]);
  const slots = config.mobileSlots
    .map((id) => flat.find((node) => node.id === id))
    .filter((node): node is NavNode => node !== undefined);
  return { tree, flat, slots };
}

export const hrefFor = (role: ProfileRole, projectId: string | undefined, segment: string): string => {
  if (role === 'entrepreneur') return segment ? `/p/${projectId}/${segment}` : `/p/${projectId}`;
  return segment ? `/r/${role}/${segment}` : `/r/${role}`;
};
