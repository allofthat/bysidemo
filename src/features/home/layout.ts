export const BLOCK_IDS = ['stats', 'roadmap', 'today', 'goals', 'attention', 'advice', 'quick'] as const;
export type BlockId = (typeof BLOCK_IDS)[number];

/** «Внимание» скрыть и убрать нельзя (ТЗ М02.1). */
export const PINNED_BLOCK: BlockId = 'attention';

export interface HomeLayout {
  order: BlockId[];
  hidden: BlockId[];
}

export const DEFAULT_LAYOUT: HomeLayout = { order: [...BLOCK_IDS], hidden: [] };

const isBlockId = (value: string): value is BlockId => (BLOCK_IDS as readonly string[]).includes(value);

/** Приводит сохранённую раскладку к актуальному набору блоков (новые добавляются в конец). */
export function normalizeLayout(saved: Partial<HomeLayout> | undefined): HomeLayout {
  const order = (saved?.order ?? []).filter(isBlockId);
  const unique = [...new Set(order)];
  for (const id of BLOCK_IDS) if (!unique.includes(id)) unique.push(id);
  const hidden = [...new Set((saved?.hidden ?? []).filter(isBlockId))].filter((id) => id !== PINNED_BLOCK);
  return { order: unique, hidden };
}

export function visibleBlocks(layout: HomeLayout): BlockId[] {
  return layout.order.filter((id) => !layout.hidden.includes(id));
}

export function toggleBlock(layout: HomeLayout, id: BlockId): HomeLayout {
  if (id === PINNED_BLOCK) return layout;
  const hidden = layout.hidden.includes(id) ? layout.hidden.filter((item) => item !== id) : [...layout.hidden, id];
  return { ...layout, hidden };
}

export function moveBlock(layout: HomeLayout, id: BlockId, direction: -1 | 1): HomeLayout {
  const index = layout.order.indexOf(id);
  const target = index + direction;
  if (index < 0 || target < 0 || target >= layout.order.length) return layout;
  const order = [...layout.order];
  const [moved] = order.splice(index, 1);
  if (moved === undefined) return layout;
  order.splice(target, 0, moved);
  return { ...layout, order };
}
