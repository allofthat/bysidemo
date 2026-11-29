import { create } from 'zustand';

/** Сценарии демо-сервера для приёмки состояний интерфейса (ТЗ М00.4, М01.3, М01.7). Только mock-режим. */
export type HomeScenario = 'normal' | 'empty' | 'error' | 'stale';
export type AgeScenario = 'adult' | 'minor_no_consent' | 'minor_consented';
export type InvestorStatusScenario = 'active' | 'pending_review' | 'rejected';

interface ScenarioState {
  home: HomeScenario;
  age: AgeScenario;
  investorStatus: InvestorStatusScenario;
  set: (patch: Partial<Omit<ScenarioState, 'set' | 'reset'>>) => void;
  reset: () => void;
}

const DEFAULTS = { home: 'normal', age: 'adult', investorStatus: 'pending_review' } as const;

export const useScenario = create<ScenarioState>((set) => ({
  ...DEFAULTS,
  set: (patch) => set(patch),
  reset: () => set({ ...DEFAULTS }),
}));
