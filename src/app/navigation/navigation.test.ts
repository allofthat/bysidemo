import { matchRoutes } from 'react-router';
import { routes } from '../router';
import { NAV_BY_ROLE } from './config';
import { IMPLEMENTED_MODULES } from './modules';
import { hrefFor, resolveNav, visibleTree } from './resolve';
import type { ModuleId } from '@/shared/api/contracts/common';
import type { BusinessPath } from '@/shared/api/contracts/project';
import type { NavNode } from './types';

const flatten = (nodes: NavNode[]): NavNode[] => nodes.flatMap((n) => (n.children ? flatten(n.children) : [n]));

describe('целостность навигации', () => {
  it('у каждого реализованного пункта меню есть реальный маршрут', () => {
    for (const [role, config] of Object.entries(NAV_BY_ROLE)) {
      for (const node of flatten(config.tree)) {
        if (!IMPLEMENTED_MODULES.has(node.module)) continue;
        const path = hrefFor(role as keyof typeof NAV_BY_ROLE, 'demo-business', node.segment);
        const matches = matchRoutes(routes, path);
        const route = matches?.at(-1)?.route as { index?: boolean; path?: string } | undefined;
        const real = route !== undefined && (route.index === true || (route.path !== undefined && route.path !== '*'));
        expect(real, `${role}/${node.id} → ${path}`).toBe(true);
      }
    }
  });

  it('идентификаторы узлов уникальны в пределах роли', () => {
    for (const config of Object.values(NAV_BY_ROLE)) {
      const ids = flatten(config.tree).map((n) => n.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('слоты нижней панели ссылаются на существующие узлы', () => {
    for (const config of Object.values(NAV_BY_ROLE)) {
      const ids = new Set(flatten(config.tree).map((n) => n.id));
      for (const slot of config.mobileSlots) expect(ids.has(slot)).toBe(true);
    }
  });
});

describe('видимость пунктов', () => {
  it('показывает только реализованные модули', () => {
    const { flat } = resolveNav('entrepreneur', 'web');
    expect(flat.map((n) => n.id)).toEqual(['home']);
  });
  it('группа без реализованных пунктов скрыта целиком', () => {
    const tree = visibleTree(NAV_BY_ROLE.entrepreneur.tree, false);
    expect(tree.map((n) => n.id)).toEqual(['workspace']);
    expect(tree[0]?.children?.map((n) => n.id)).toEqual(['home']);
  });
  it('пункты, привязанные к пути проекта, видны только нужным проектам', () => {
    const modules = IMPLEMENTED_MODULES as Set<ModuleId>;
    modules.add('M07');
    try {
      const ids = (path: BusinessPath) => flatten(visibleTree(NAV_BY_ROLE.entrepreneur.tree, false, path)).map((n) => n.id);
      expect(ids('startup')).toContain('idea');
      expect(ids('business')).not.toContain('idea');
      expect(ids('business')).toContain('demand');
    } finally {
      modules.delete('M07');
    }
  });
  it('в мини-приложении остаются только разрешённые разделы', () => {
    const miniTree = visibleTree(NAV_BY_ROLE.entrepreneur.tree, true);
    expect(flatten(miniTree).every((n) => n.miniApp)).toBe(true);
  });
});
