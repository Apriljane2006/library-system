import { FormEvent, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import { Resource, Row } from '../types';

export default function Form({ res }: { res: Resource }) {
  const { id } = useParams();
  const nav = useNavigate();
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(Boolean(id));

  useEffect(() => {
    if (!id) return;
    api<Row>(`/${res.path}/${id}`)
      .then((r) => setValues(Object.fromEntries(res.fields.map((f) => [f.name, String(r[f.name])]))))
      .catch((e: Error) => setError(e.message)).finally(() => setBusy(false));
  }, [id, res]);

  async function save(e: FormEvent) {
    e.preventDefault();
    if (res.fields.some((f) => !values[f.name]?.trim())) return setError('Please fill in all fields.');
    const body = Object.fromEntries(res.fields.map((f) => [f.name, f.type === 'number' ? Number(values[f.name]) : values[f.name]]));
    setBusy(true);
    try {
      await api(id ? `/${res.path}/${id}` : `/${res.path}`, id ? 'PUT' : 'POST', body);
      nav(`/${res.path}`);
    } catch (err) { setError((err as Error).message); setBusy(false); }
  }

  return (
    <form onSubmit={save} noValidate>
      <h1>{id ? 'Edit' : 'Add'} {res.one}</h1>
      {error && <p className="error">{error}</p>}
      {res.fields.map((f) => (
        <label key={f.name}>{f.label}
          <input type={f.type} value={values[f.name] ?? ''} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })} />
        </label>
      ))}
      <button className="btn" disabled={busy}>Save {res.one}</button>
    </form>
  );
}
