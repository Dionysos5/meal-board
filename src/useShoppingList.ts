import { useMemo } from 'react';
import { useLibrary } from '@/src/LibraryContext';
import { useMealPlan } from '@/src/MealPlanContext';

export type ShoppingListItem = { item: string; count: number };

export function useShoppingList(): ShoppingListItem[] {
  const { library } = useLibrary();
  const { weekPlan } = useMealPlan();

  return useMemo(() => {
    const manifest: Record<string, number> = {};
    for (const dayPlan of Object.values(weekPlan)) {
      for (const slot of Object.values(dayPlan)) {
        const libItem = library.find((l) => l.id === slot.libId);
        if (!libItem) continue;
        const portions = slot.portions;
        for (const line of libItem.ingredients.split('\n')) {
          const trimmed = line.trim();
          if (!trimmed) continue;
          manifest[trimmed] = (manifest[trimmed] ?? 0) + portions;
        }
      }
    }
    return Object.entries(manifest).map(([item, count]) => ({ item, count }));
  }, [weekPlan, library]);
}
