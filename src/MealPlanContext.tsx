'use client';

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import type { AllWeeks, MealSlot, MealType, WeekPlan } from '@/src/types';
import { INITIAL_WEEK_PLAN } from '@/src/seeds';
import { localStorageAdapter } from '@/src/storage';

const WEEKS_KEY = 'mealboard_weeks';
const CHECKS_KEY = 'mealboard_checks';
const DEFAULT_WEEK_ID = 'current';

type MealPlanContextValue = {
  allWeeks: AllWeeks;
  activeWeekId: string;
  weekPlan: WeekPlan;
  checkedItems: string[];
  setSlot: (weekId: string, day: string, type: MealType, slot: MealSlot | null) => void;
  clearWeek: (weekId: string) => void;
  toggleChecked: (item: string) => void;
  clearChecked: () => void;
};

const MealPlanContext = createContext<MealPlanContextValue | null>(null);

export function MealPlanProvider({ children }: { children: ReactNode }) {
  const [allWeeks, setAllWeeks] = useState<AllWeeks>({});
  const [activeWeekId] = useState(DEFAULT_WEEK_ID);
  const [checkedItems, setCheckedItems] = useState<string[]>([]);

  useEffect(() => {
    Promise.all([
      localStorageAdapter.get<AllWeeks>(WEEKS_KEY),
      localStorageAdapter.get<string[]>(CHECKS_KEY),
    ]).then(([savedWeeks, savedChecks]) => {
      setAllWeeks(savedWeeks ?? { [DEFAULT_WEEK_ID]: INITIAL_WEEK_PLAN });
      setCheckedItems(savedChecks ?? []);
    });
  }, []);

  const persistWeeks = useCallback((next: AllWeeks) => {
    setAllWeeks(next);
    localStorageAdapter.set(WEEKS_KEY, next);
  }, []);

  const setSlot = useCallback((weekId: string, day: string, type: MealType, slot: MealSlot | null) => {
    const next = { ...allWeeks };
    if (!next[weekId]) next[weekId] = {};
    if (!next[weekId][day]) next[weekId][day] = {};
    if (slot === null) {
      delete next[weekId][day][type];
    } else {
      next[weekId][day] = { ...next[weekId][day], [type]: slot };
    }
    persistWeeks(next);
  }, [allWeeks, persistWeeks]);

  const clearWeek = useCallback((weekId: string) => {
    const next = { ...allWeeks, [weekId]: {} };
    persistWeeks(next);
    setCheckedItems([]);
    localStorageAdapter.set(CHECKS_KEY, []);
  }, [allWeeks, persistWeeks]);

  const toggleChecked = useCallback((item: string) => {
    const next = checkedItems.includes(item)
      ? checkedItems.filter((i) => i !== item)
      : [...checkedItems, item];
    setCheckedItems(next);
    localStorageAdapter.set(CHECKS_KEY, next);
  }, [checkedItems]);

  const clearChecked = useCallback(() => {
    setCheckedItems([]);
    localStorageAdapter.set(CHECKS_KEY, []);
  }, []);

  const weekPlan = allWeeks[activeWeekId] ?? {};

  return (
    <MealPlanContext.Provider value={{
      allWeeks, activeWeekId, weekPlan, checkedItems,
      setSlot, clearWeek, toggleChecked, clearChecked,
    }}>
      {children}
    </MealPlanContext.Provider>
  );
}

export function useMealPlan(): MealPlanContextValue {
  const ctx = useContext(MealPlanContext);
  if (!ctx) throw new Error('useMealPlan must be used within MealPlanProvider');
  return ctx;
}
