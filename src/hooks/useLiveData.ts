import { useCallback, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';

export function useLiveData<T>(loader: () => T, deps: unknown[] = []): [T, () => void] {
  const location = useLocation();
  const [version, setVersion] = useState(0);
  const refresh = useCallback(() => setVersion((v) => v + 1), []);
  const data = useMemo(() => loader(), [location.pathname, version, ...deps]);
  return [data, refresh];
}
