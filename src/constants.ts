import type { ElementType } from 'react';
import {
  Coffee, Sun, Moon, Store, ChefHat, Layers, Utensils,
} from 'lucide-react';
import type { EffortLevel } from '@/src/types';

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;

export const GRID_ROWS = [
  { id: 'breakfast' as const, label: 'Breakfast', icon: Coffee },
  { id: 'lunch' as const, label: 'Lunch', icon: Sun },
  { id: 'dinner' as const, label: 'Dinner', icon: Moon },
];

export const LIB_CATEGORIES = [
  { id: 'breakfast' as const, label: 'Breakfast', icon: Coffee },
  { id: 'meal' as const, label: 'Meal', icon: Utensils },
];

export const EFFORT_LEVELS: Record<EffortLevel, {
  id: EffortLevel;
  label: string;
  icon: ElementType;
  bgColor: string;
  borderColor: string;
  tagStyle: string;
  iconColor: string;
}> = {
  none: { id: 'none', label: 'Ready', icon: Store, bgColor: 'bg-white', borderColor: 'border-stone-100', tagStyle: 'text-stone-400 border-stone-100 bg-stone-50', iconColor: 'text-stone-300' },
  single: { id: 'single', label: 'Cook', icon: ChefHat, bgColor: 'bg-emerald-100', borderColor: 'border-emerald-200', tagStyle: 'text-emerald-700 border-emerald-300 bg-emerald-50', iconColor: 'text-emerald-600' },
  batch: { id: 'batch', label: 'Batch', icon: Layers, bgColor: 'bg-amber-100', borderColor: 'border-amber-200', tagStyle: 'text-amber-700 border-amber-300 bg-amber-50', iconColor: 'text-amber-600' },
};
