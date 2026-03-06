'use client';

import { useState } from 'react';
import { X, ChevronRight, Sparkles } from 'lucide-react';
import { GRID_ROWS, EFFORT_LEVELS } from '@/src/constants';
import { useLibrary } from '@/src/LibraryContext';
import { useMealPlan } from '@/src/MealPlanContext';
import type { EffortLevel, MealType } from '@/src/types';

type Props = {
  slot: { day: string; type: MealType };
  onClose: () => void;
};

export function MealEditor({ slot, onClose }: Props) {
  const { library, promoteCustom } = useLibrary();
  const { weekPlan, activeWeekId, setSlot } = useMealPlan();

  const existing = weekPlan[slot.day]?.[slot.type];
  const existingLib = existing ? library.find((l) => l.id === existing.libId) : null;

  const [inputPortions, setInputPortions] = useState(existing?.portions ?? 1);
  const [inputEffort, setInputEffort] = useState<EffortLevel>(existing?.effort ?? 'none');
  const [inputValue, setInputValue] = useState(existingLib?.name ?? '');
  const [isCustomEntry, setIsCustomEntry] = useState(false);

  const rowLabel = GRID_ROWS.find((r) => r.id === slot.type)?.label ?? slot.type;
  const filteredLibrary = library.filter((m) =>
    slot.type === 'breakfast' ? m.category === 'breakfast' : m.category === 'meal'
  );

  const pickLibraryItem = (libId: string, effort: EffortLevel) => {
    setSlot(activeWeekId, slot.day, slot.type, { libId, effort, portions: inputPortions });
    onClose();
  };

  const commitCustom = () => {
    if (!inputValue.trim()) {
      setSlot(activeWeekId, slot.day, slot.type, null);
    } else {
      const libId = promoteCustom(inputValue);
      setSlot(activeWeekId, slot.day, slot.type, { libId, effort: inputEffort, portions: inputPortions });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-stone-100 flex justify-between items-start bg-stone-50/50">
          <div>
            <div className="flex items-center gap-2 text-stone-400 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{slot.day}</span>
              <ChevronRight size={10} />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{rowLabel}</span>
            </div>
            <h2 className="text-2xl font-black italic uppercase tracking-tighter text-black leading-none">Meal Protocol</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-lg transition-all shadow-sm border border-stone-100">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-8">
          {!isCustomEntry ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between px-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Library Blueprints</p>
                <button onClick={() => setIsCustomEntry(true)} className="text-[9px] font-black text-black underline uppercase tracking-widest">Or Custom Entry</button>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {filteredLibrary.map((meal) => (
                  <button
                    key={meal.id}
                    onClick={() => pickLibraryItem(meal.id, meal.effort)}
                    className="flex items-center justify-between p-4 rounded-2xl border bg-white border-stone-100 text-stone-800 hover:border-black transition-all"
                  >
                    <span className="font-bold text-base">{meal.name}</span>
                    <Sparkles size={14} className="text-stone-200" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between px-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Manual Entry</p>
                <button onClick={() => setIsCustomEntry(false)} className="text-[9px] font-black text-black underline uppercase tracking-widest">Back to Blueprints</button>
              </div>
              <textarea
                autoFocus
                placeholder="Enter meal name..."
                className="w-full h-24 p-4 bg-stone-50 rounded-2xl text-xl font-semibold focus:outline-none resize-none leading-relaxed tracking-tight"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-8 pt-4 border-t border-stone-100">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-3 ml-1">Portions</p>
              <div className="flex bg-stone-50 p-1 rounded-xl border border-stone-100">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    onClick={() => setInputPortions(num)}
                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${inputPortions === num ? 'bg-white text-black shadow-sm' : 'text-stone-300 hover:text-stone-500'}`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-3 ml-1">Effort</p>
              <div className="flex bg-stone-50 p-1 rounded-xl border border-stone-100">
                {Object.values(EFFORT_LEVELS).map((level) => (
                  <button
                    key={level.id}
                    onClick={() => setInputEffort(level.id)}
                    className={`flex-1 py-2 flex justify-center rounded-lg transition-all ${inputEffort === level.id ? 'bg-white shadow-sm' : 'grayscale opacity-30 hover:opacity-60'}`}
                  >
                    <level.icon size={14} className={inputEffort === level.id ? level.iconColor : 'text-stone-300'} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer — only shown in custom entry mode */}
        {isCustomEntry && (
          <div className="p-6 bg-stone-50/50 border-t border-stone-100">
            <button
              onClick={commitCustom}
              className="w-full bg-black text-white py-5 rounded-2xl font-bold uppercase tracking-widest hover:bg-stone-800 transition-all shadow-lg active:scale-95"
            >
              Commit Protocol
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
