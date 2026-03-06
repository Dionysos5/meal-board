import type { LibraryItem, WeekPlan } from '@/src/types';

export const INITIAL_LIBRARY: LibraryItem[] = [
  { id: '1', name: 'Sandwich and protein shake', category: 'breakfast', effort: 'single', ingredients: '2 slices Bread\n50g Ham\n1 scoop Protein Powder\n300ml Milk' },
  { id: '2', name: 'Roasted Chicken Wrap', category: 'meal', effort: 'single', ingredients: '1 Tortilla\n100g Chicken\nHandful Spinach\n1 tbsp Mayo' },
  { id: '3', name: 'Office Salad', category: 'meal', effort: 'none', ingredients: 'Mixed Greens\nCherry Tomatoes\nCucumber\nVinaigrette' },
  { id: '4', name: 'Red Lentil Curry & Rice', category: 'meal', effort: 'batch', ingredients: '50g Red Lentils\n1/4 Onion\n100ml Coconut Milk\n50g Rice' },
  { id: '5', name: 'Spaghetti Bolognese', category: 'meal', effort: 'batch', ingredients: '100g Pasta\n100g Ground Beef\n150ml Tomato Sauce' },
  { id: 'ext', name: 'External Dining', category: 'meal', effort: 'none', ingredients: '' },
];

export const INITIAL_WEEK_PLAN: WeekPlan = {
  Monday: { breakfast: { libId: '1', effort: 'single', portions: 1 }, lunch: { libId: '2', effort: 'single', portions: 1 }, dinner: { libId: '4', effort: 'batch', portions: 1 } },
  Tuesday: { breakfast: { libId: '1', effort: 'single', portions: 1 }, lunch: { libId: '3', effort: 'none', portions: 1 }, dinner: { libId: '4', effort: 'none', portions: 1 } },
  Wednesday: { breakfast: { libId: '1', effort: 'single', portions: 1 }, lunch: { libId: '2', effort: 'single', portions: 1 }, dinner: { libId: '5', effort: 'batch', portions: 1 } },
  Thursday: { breakfast: { libId: '1', effort: 'single', portions: 1 }, lunch: { libId: '3', effort: 'none', portions: 1 }, dinner: { libId: '5', effort: 'none', portions: 1 } },
  Friday: { breakfast: { libId: '1', effort: 'single', portions: 1 }, lunch: { libId: '2', effort: 'single', portions: 1 } },
  Saturday: { breakfast: { libId: '1', effort: 'single', portions: 1 }, dinner: { libId: 'ext', effort: 'none', portions: 1 } },
  Sunday: { lunch: { libId: '3', effort: 'none', portions: 1 } },
};
