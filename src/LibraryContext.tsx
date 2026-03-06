'use client';

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import type { LibraryItem } from '@/src/types';
import { INITIAL_LIBRARY } from '@/src/seeds';
import { localStorageAdapter } from '@/src/storage';

const STORAGE_KEY = 'mealboard_library';

type LibraryContextValue = {
  library: LibraryItem[];
  addItem: (item: Omit<LibraryItem, 'id'>) => string;
  updateItem: (id: string, patch: Partial<Omit<LibraryItem, 'id'>>) => void;
  deleteItem: (id: string) => void;
  promoteCustom: (name: string) => string;
};

const LibraryContext = createContext<LibraryContextValue | null>(null);

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [library, setLibrary] = useState<LibraryItem[]>([]);

  useEffect(() => {
    localStorageAdapter.get<LibraryItem[]>(STORAGE_KEY).then((saved) => {
      setLibrary(saved ?? INITIAL_LIBRARY);
    });
  }, []);

  const persist = useCallback((next: LibraryItem[]) => {
    setLibrary(next);
    localStorageAdapter.set(STORAGE_KEY, next);
  }, []);

  const addItem = useCallback((item: Omit<LibraryItem, 'id'>): string => {
    const id = Date.now().toString();
    persist([...library, { ...item, id }]);
    return id;
  }, [library, persist]);

  const updateItem = useCallback((id: string, patch: Partial<Omit<LibraryItem, 'id'>>) => {
    persist(library.map((item) => item.id === id ? { ...item, ...patch } : item));
  }, [library, persist]);

  const deleteItem = useCallback((id: string) => {
    persist(library.filter((item) => item.id !== id));
  }, [library, persist]);

  const promoteCustom = useCallback((name: string): string => {
    const trimmed = name.trim();
    const existing = library.find(
      (item) => item.source === 'custom' && item.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (existing) return existing.id;
    return addItem({ name: trimmed, category: 'meal', effort: 'none', ingredients: '', source: 'custom' });
  }, [library, addItem]);

  return (
    <LibraryContext.Provider value={{ library, addItem, updateItem, deleteItem, promoteCustom }}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary(): LibraryContextValue {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error('useLibrary must be used within LibraryProvider');
  return ctx;
}
