import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'horizon:favourites';

function read(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

const listeners = new Set<(ids: string[]) => void>();

function write(ids: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    /* storage unavailable — favourites stay in memory for this session */
  }
  listeners.forEach((listener) => listener(ids));
}

export function useFavourites() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    setIds(read());
    const listener = (next: string[]) => setIds(next);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const toggle = useCallback((id: string) => {
    const current = read();
    const next = current.includes(id) ? current.filter((v) => v !== id) : [...current, id];
    write(next);
  }, []);

  const isFavourite = useCallback((id: string) => ids.includes(id), [ids]);

  return { favourites: ids, toggle, isFavourite, count: ids.length };
}
