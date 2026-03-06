'use client';

import { useState, useEffect } from 'react';
import { UtensilsCrossed, Plus, Edit3, RotateCcw } from 'lucide-react';
import { DAYS, GRID_ROWS, EFFORT_LEVELS } from '@/src/constants';
import { useLibrary } from '@/src/LibraryContext';
import { useMealPlan } from '@/src/MealPlanContext';
import { EffortBadge } from '@/src/EffortBadge';
import { MealEditor } from '@/src/MealEditor';
import type { MealType } from '@/src/types';

type EditingSlot = { day: string; type: MealType };

export function PlannerView() {
  const { library } = useLibrary();
  const { weekPlan, activeWeekId, clearWeek } = useMealPlan();

  const [todayIndex, setTodayIndex] = useState(-1);
  const [editingSlot, setEditingSlot] = useState<EditingSlot | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  useEffect(() => {
    const day = new Date().getDay();
    setTodayIndex(day === 0 ? 6 : day - 1);
  }, []);

  return (
    <section className="animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="relative overflow-x-auto rounded-xl border border-stone-300 bg-white shadow-sm">
        <div className="min-w-[1100px]">
          {/* Day header row */}
          <div className="grid grid-cols-[140px_repeat(7,minmax(0,1fr))] border-b border-stone-200 bg-stone-50/50 sticky top-0 z-20 backdrop-blur-xl">
            <div className="p-4 border-r border-stone-100 flex items-center justify-center opacity-10">
              <UtensilsCrossed size={14} />
            </div>
            {DAYS.map((day, idx) => (
              <div key={day} className="p-4 text-center border-r border-stone-100 last:border-r-0 flex items-center justify-center gap-2 h-14">
                <span className={`text-[11px] font-bold tracking-[0.2em] uppercase ${idx === todayIndex ? 'text-black' : 'text-stone-400'}`}>
                  {day.slice(0, 3)}
                </span>
                {idx === todayIndex && (
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.4)]" />
                )}
              </div>
            ))}
          </div>

          {/* Meal rows */}
          <div className="divide-y divide-stone-100">
            {GRID_ROWS.map((row) => (
              <div key={row.id} className="grid grid-cols-[140px_repeat(7,minmax(0,1fr))] min-h-[140px]">
                <div className="p-4 flex flex-col items-center justify-center gap-2 bg-stone-50/20 border-r border-stone-200 sticky left-0 z-10 backdrop-blur-sm">
                  <row.icon size={18} className="text-stone-300" />
                  <span className="text-[9px] font-bold uppercase tracking-widest text-stone-400">{row.label}</span>
                </div>
                {DAYS.map((day) => {
                  const slot = weekPlan[day]?.[row.id as MealType];
                  const libItem = slot ? library.find((l) => l.id === slot.libId) : null;
                  const effort = EFFORT_LEVELS[slot?.effort ?? 'none'];

                  return (
                    <div
                      key={`${day}-${row.id}`}
                      onClick={() => setEditingSlot({ day, type: row.id as MealType })}
                      className={`group relative p-5 border-r border-stone-100 last:border-r-0 cursor-pointer transition-all duration-200 overflow-hidden border-b-2 ${effort.bgColor} ${effort.borderColor} hover:bg-stone-50/80`}
                    >
                      {libItem ? (
                        <div className="h-full flex flex-col">
                          <div className="flex justify-between items-start mb-2">
                            <EffortBadge levelId={slot?.effort} portions={slot?.portions ?? 1} />
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity ml-auto">
                              <Edit3 size={12} className="text-stone-300" />
                            </div>
                          </div>
                          <p className="text-[13px] font-semibold leading-relaxed text-stone-900 break-words line-clamp-5 tracking-tight">
                            {libItem.name}
                          </p>
                        </div>
                      ) : (
                        <div className="h-full flex flex-col items-center justify-center gap-2 text-stone-200 group-hover:text-black transition-colors">
                          <Plus size={14} className="border border-dashed border-stone-200 p-0.5 rounded" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-center pb-8">
        <button
          onClick={() => setShowClearConfirm(true)}
          className="flex items-center gap-2 px-6 py-2.5 text-stone-300 hover:text-red-500 transition-all text-[10px] font-bold uppercase tracking-widest border border-dashed border-stone-200 rounded-xl"
        >
          <RotateCcw size={14} /> Clear Plan
        </button>
      </div>

      {editingSlot && (
        <MealEditor slot={editingSlot} onClose={() => setEditingSlot(null)} />
      )}

      {showClearConfirm && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white p-10 rounded-[2rem] max-w-xs w-full shadow-xl text-center">
            <h3 className="text-xl font-black uppercase italic mb-2 tracking-tighter text-red-500">Purge Board?</h3>
            <p className="text-stone-400 text-xs mb-8 leading-relaxed font-bold tracking-widest uppercase text-center">
              This will clear the planner and checklist.
            </p>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => { clearWeek(activeWeekId); setShowClearConfirm(false); }}
                className="w-full bg-red-600 text-white font-bold uppercase tracking-widest text-[9px] py-4 rounded-xl hover:bg-red-700 transition-all shadow-lg shadow-red-100"
              >
                Clear All
              </button>
              <button
                onClick={() => setShowClearConfirm(false)}
                className="w-full py-4 font-bold text-stone-400 hover:text-stone-600 transition-colors text-[9px] uppercase tracking-widest"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
