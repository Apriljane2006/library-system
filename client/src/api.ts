import { useCallback, useEffect, useState } from 'react';

const BASE: string = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api';

export async function api<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(BASE + path, { method, headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error('Cannot reach the server. Check that the API is running.');
  }
  if (res.status === 204) return undefined as T;
  const json = await res.json();
  if (!res.ok) {
    const details = Object.entries((json.details ?? {}) as Record<string, string[]>).map(([k, v]) => `${k}: ${v.join(', ')}`);
    throw new Error(details.length ? details.join('; ') : json.error);
  }
  return json as T;
}

export function useApi<T>(path: string) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const reload = useCallback(() => {
    setLoading(true);
    api<T>(path).then((d) => { setData(d); setError(''); })
      .catch((e: Error) => setError(e.message)).finally(() => setLoading(false));
  }, [path]);
  useEffect(reload, [reload]);
  return { data, error, loading, reload };
}
