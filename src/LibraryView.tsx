'use client';

import { useState } from 'react';
import { Edit3, Trash2 } from 'lucide-react';
import { LIB_CATEGORIES, EFFORT_LEVELS } from '@/src/constants';
import { useLibrary } from '@/src/LibraryContext';
import type { EffortLevel, LibraryItem } from '@/src/types';

type FormState = {
  name: string;
  category: 'breakfast' | 'meal';
  effort: EffortLevel;
  ingredients: string;
};

const EMPTY_FORM: FormState = { name: '', category: 'meal', effort: 'single', ingredients: '' };

export function LibraryView() {
  const { library, addItem, updateItem, deleteItem } = useLibrary();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  const startEdit = (meal: LibraryItem) => {
    setEditingId(meal.id);
    setForm({ name: meal.name, category: meal.category, effort: meal.effort, ingredients: meal.ingredients });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleSubmit = () => {
    if (!form.name.trim()) return;
    if (editingId) {
      updateItem(editingId, form);
    } else {
      addItem(form);
    }
    cancelEdit();
  };

  return (
    <main className="max-w-4xl mx-auto pb-12 animate-in fade-in duration-300">
      <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] gap-8">
        {/* Form panel */}
        <div className="bg-white border border-stone-200 rounded-2xl p-8 h-fit md:sticky top-4 shadow-sm">
          <h3 className="text-lg font-black uppercase italic mb-6">
            {editingId ? 'Update Blueprint' : 'Meal Blueprint'}
          </h3>
          <div className="space-y-4">
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Meal Name..."
              className="w-full p-3 bg-stone-50 border border-stone-100 rounded-xl focus:outline-none focus:border-black transition-colors font-medium text-sm"
            />
            <div className="grid grid-cols-2 gap-4">
              <select
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as FormState['category'] }))}
                className="w-full p-3 bg-stone-50 border border-stone-100 rounded-xl focus:outline-none text-[10px] font-bold uppercase tracking-widest"
              >
                {LIB_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
              <select
                value={form.effort}
                onChange={(e) => setForm((f) => ({ ...f, effort: e.target.value as EffortLevel }))}
                className="w-full p-3 bg-stone-50 border border-stone-100 rounded-xl focus:outline-none text-[10px] font-bold uppercase tracking-widest"
              >
                {Object.values(EFFORT_LEVELS).map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
              </select>
            </div>
            <textarea
              value={form.ingredients}
              onChange={(e) => setForm((f) => ({ ...f, ingredients: e.target.value }))}
              placeholder="Ingredients (1 portion)..."
              className="w-full p-3 bg-stone-50 border border-stone-100 rounded-xl focus:outline-none focus:border-black transition-colors h-40 resize-none font-medium text-sm leading-relaxed"
            />
            <div className="flex flex-col gap-2 pt-2">
              <button
                onClick={handleSubmit}
                className="w-full bg-black text-white py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-stone-800 transition-all shadow-lg"
              >
                {editingId ? 'Commit Update' : 'Save Blueprint'}
              </button>
              {editingId && (
                <button
                  onClick={cancelEdit}
                  className="text-[9px] font-black uppercase text-stone-400 hover:text-black"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Cards panel */}
        <div className="space-y-8">
          {LIB_CATEGORIES.map((cat) => {
            const items = library.filter((m) => m.category === cat.id);
            if (items.length === 0) return null;
            return (
              <div key={cat.id} className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-stone-400 px-2 flex items-center gap-2">
                  <cat.icon size={12} /> {cat.label}s
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {items.map((meal) => (
                    <div key={meal.id} className="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm hover:border-black transition-all group flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-base leading-tight pr-4">{meal.name}</h4>
                        <div className="flex items-center gap-1">
                          <button onClick={() => startEdit(meal)} className="text-stone-200 hover:text-black transition-colors p-1">
                            <Edit3 size={14} />
                          </button>
                          <button onClick={() => deleteItem(meal.id)} className="text-stone-200 hover:text-red-500 transition-colors p-1">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      <div className={`w-fit mb-4 flex items-center gap-1 px-1.5 py-0.5 rounded border text-[7px] font-bold uppercase tracking-widest shadow-sm ${EFFORT_LEVELS[meal.effort]?.tagStyle}`}>
                        {meal.effort}
                      </div>
                      <div className="text-[11px] text-stone-400 space-y-1 font-medium italic mt-auto">
                        {meal.ingredients
                          ? meal.ingredients.split('\n').slice(0, 3).map((ing, i) => <div key={i}>• {ing}</div>)
                          : 'No ingredients'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
