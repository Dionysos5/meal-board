'use client';

import { useState } from 'react';
import { LibraryProvider } from '@/src/LibraryContext';
import { MealPlanProvider } from '@/src/MealPlanContext';
import { AppHeader } from '@/src/AppHeader';
import { PlannerView } from '@/src/PlannerView';
import { LibraryView } from '@/src/LibraryView';
import { GroceryView } from '@/src/GroceryView';

type Tab = 'planner' | 'library' | 'grocery';

export function App() {
  const [activeTab, setActiveTab] = useState<Tab>('planner');

  return (
    <LibraryProvider>
      <MealPlanProvider>
        <div className="min-h-screen bg-[#F7F6F2] text-[#1C1C1A] font-sans antialiased selection:bg-stone-200">
          <div className="max-w-[1600px] mx-auto px-4 py-4 md:px-8">
            <AppHeader activeTab={activeTab} onTabChange={setActiveTab} />
            {activeTab === 'planner' && <PlannerView />}
            {activeTab === 'library' && <LibraryView />}
            {activeTab === 'grocery' && <GroceryView />}
          </div>
        </div>
      </MealPlanProvider>
    </LibraryProvider>
  );
}
