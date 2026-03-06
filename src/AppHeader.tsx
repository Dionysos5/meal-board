import { UtensilsCrossed, LayoutGrid, BookOpen, ShoppingBag } from 'lucide-react';

type Tab = 'planner' | 'library' | 'grocery';

type Props = { activeTab: Tab; onTabChange: (tab: Tab) => void };

const TABS = [
  { id: 'planner' as const, label: 'PLANNER', icon: LayoutGrid },
  { id: 'library' as const, label: 'LIBRARY', icon: BookOpen },
  { id: 'grocery' as const, label: 'GROCERY', icon: ShoppingBag },
];

export function AppHeader({ activeTab, onTabChange }: Props) {
  return (
    <header className="flex flex-col lg:flex-row lg:items-center justify-between mb-6 border-b border-stone-200 pb-4 gap-4">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-black text-white rounded-lg flex items-center justify-center shadow-md">
          <UtensilsCrossed size={18} />
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tight uppercase italic leading-none text-stone-900">The Slate</h1>
          <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-stone-400 mt-1">Modular v12.0</p>
        </div>
      </div>

      <nav className="flex bg-stone-200/50 p-1 rounded-xl border border-stone-200 backdrop-blur-sm">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-6 py-2 rounded-lg text-[10px] font-bold tracking-widest flex items-center gap-2 transition-all ${activeTab === tab.id ? 'bg-white text-black shadow-sm' : 'text-stone-400 hover:text-stone-600'}`}
          >
            <tab.icon size={12} />
            {tab.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
