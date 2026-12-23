import { ReactNode } from 'react';

export function Status({ loading, error, empty, children }: { loading: boolean; error: string; empty?: boolean; children: ReactNode }) {
  if (loading) return <p>Loading…</p>;
  if (error) return <p className="error">{error}</p>;
  if (empty) return <p>No records yet.</p>;
  return <>{children}</>;
}

export async function confirmDelete(run: () => Promise<unknown>, done: () => void): Promise<void> {
  if (!window.confirm('Delete this record?')) return;
  try { await run(); done(); } catch (e) { window.alert((e as Error).message); }
}
