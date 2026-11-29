import { DEFAULT_LAYOUT, moveBlock, normalizeLayout, toggleBlock, visibleBlocks } from './layout';

describe('layout главного экрана', () => {
  it('добавляет недостающие блоки и убирает неизвестные', () => {
    const layout = normalizeLayout({ order: ['today', 'unknown' as never, 'stats'] });
    expect(layout.order.slice(0, 2)).toEqual(['today', 'stats']);
    expect(layout.order).toHaveLength(7);
  });
  it('блок «Внимание» нельзя скрыть', () => {
    expect(toggleBlock(DEFAULT_LAYOUT, 'attention')).toEqual(DEFAULT_LAYOUT);
    expect(normalizeLayout({ hidden: ['attention'] }).hidden).toEqual([]);
  });
  it('скрывает и показывает блок', () => {
    const hidden = toggleBlock(DEFAULT_LAYOUT, 'goals');
    expect(visibleBlocks(hidden)).not.toContain('goals');
    expect(visibleBlocks(toggleBlock(hidden, 'goals'))).toContain('goals');
  });
  it('двигает блок и не выходит за границы', () => {
    expect(moveBlock(DEFAULT_LAYOUT, 'roadmap', -1).order[0]).toBe('roadmap');
    expect(moveBlock(DEFAULT_LAYOUT, 'stats', -1)).toBe(DEFAULT_LAYOUT);
  });
});
