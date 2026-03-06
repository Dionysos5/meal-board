export type EffortLevel = 'none' | 'single' | 'batch';
export type MealType = 'breakfast' | 'lunch' | 'dinner';

export type LibraryItem = {
  id: string;
  name: string;
  category: 'breakfast' | 'meal';
  effort: EffortLevel;
  ingredients: string;
  source?: 'custom';
};

export type MealSlot = {
  libId: string;
  effort: EffortLevel;
  portions: number;
};

export type DayPlan = Partial<Record<MealType, MealSlot>>;
export type WeekPlan = Record<string, DayPlan>;
export type AllWeeks = Record<string, WeekPlan>;
