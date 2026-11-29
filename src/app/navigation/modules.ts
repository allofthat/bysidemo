import type { ModuleId } from '@/shared/api/contracts/common';

/**
 * Реестр реализованных модулей ТЗ. Элемент навигации появляется в интерфейсе
 * только когда его модуль добавлен сюда: так в продукте нет кнопок, ведущих в пустоту.
 * Добавляя модуль, добавьте маршрут и отметьте его здесь — тест целостности это проверит.
 */
export const IMPLEMENTED_MODULES: ReadonlySet<ModuleId> = new Set<ModuleId>(['M02']);

export const isModuleImplemented = (id: ModuleId): boolean => IMPLEMENTED_MODULES.has(id);
