'use client';

import { ShoppingBag, ClipboardCheck } from 'lucide-react';
import { useMealPlan } from '@/src/MealPlanContext';
import { useShoppingList } from '@/src/useShoppingList';

export function GroceryView() {
  const { checkedItems, toggleChecked } = useMealPlan();
  const shoppingList = useShoppingList();

  const copyToClipboard = () => {
    const text = shoppingList.map((i) => `${i.count} x ${i.item}`).join('\n');
    navigator.clipboard.writeText(text).catch(() => {
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    });
  };

  return (
    <main className="max-w-2xl mx-auto pb-12 animate-in fade-in duration-300">
      <div className="bg-white border border-stone-200 rounded-2xl p-10 shadow-sm min-h-[500px]">
        <div className="flex items-center justify-between mb-8 border-b border-stone-100 pb-5">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} className="text-stone-300" />
            <h3 className="text-xl font-black italic uppercase tracking-tighter text-black">Order List</h3>
          </div>
          <button
            onClick={copyToClipboard}
            className="flex items-center gap-2 text-[10px] font-bold text-stone-400 uppercase tracking-widest hover:text-black border border-stone-100 px-3 py-1.5 rounded-lg transition-all"
          >
            <ClipboardCheck size={12} /> Copy for Order
          </button>
        </div>

        {shoppingList.length > 0 ? (
          <div className="space-y-2">
            {shoppingList.map((entry) => {
              const isChecked = checkedItems.includes(entry.item);
              return (
                <div
                  key={entry.item}
                  onClick={() => toggleChecked(entry.item)}
                  className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${isChecked ? 'bg-stone-50 opacity-50 border-transparent' : 'bg-white border-stone-50 hover:border-black shadow-sm'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${isChecked ? 'bg-black text-white' : 'bg-stone-100 text-stone-400'}`}>
                      <span className="text-[10px] font-bold">{entry.count}</span>
                    </div>
                    <span className={`text-base font-semibold ${isChecked ? 'line-through text-stone-400' : 'text-stone-800'}`}>
                      {entry.item}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="h-64 flex flex-col items-center justify-center text-stone-200">
            <ShoppingBag size={40} className="mb-4 opacity-10" />
            <p className="italic text-sm font-bold uppercase tracking-widest">Plan is currently empty</p>
          </div>
        )}
      </div>
    </main>
  );
}
