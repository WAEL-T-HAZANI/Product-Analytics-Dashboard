import { useSearchParams } from 'react-router-dom';
import { useMemo } from 'react';

export function useQueryParamsState<T extends Record<string, string | undefined>>(
  defaults: T
): [T, (updates: Partial<T>) => void] {
  const [searchParams, setSearchParams] = useSearchParams();

  const state = useMemo(() => {
    const result = { ...defaults };
    for (const key in defaults) {
      const value = searchParams.get(key);
      if (value !== null) {
        result[key] = value as T[Extract<keyof T, string>];
      }
    }
    return result;
  }, [searchParams, defaults]);

  const updateState = (updates: Partial<T>) => {
    const newParams = new URLSearchParams(searchParams);
    for (const key in updates) {
      const value = updates[key];
      if (value === undefined || value === '') {
        newParams.delete(key);
      } else {
        newParams.set(key, value);
      }
    }
    setSearchParams(newParams, { replace: true });
  };

  return [state, updateState];
}

