import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api, useApi } from '../api';
import { confirmDelete, Status } from '../components';
import { Paginated, Resource, Row } from '../types';

export default function List({ res }: { res: Resource }) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const q = useApi<Paginated<Row>>(`/${res.path}?search=${encodeURIComponent(search)}&page=${page}`);
  const pages = Math.max(1, Math.ceil((q.data?.total ?? 0) / 10));
  return (
    <>
      <h1>{res.title}</h1>
      <div className="bar">
        <input placeholder={`Search ${res.title.toLowerCase()}`} value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <Link className="btn" to={`/${res.path}/new`}>Add {res.one}</Link>
      </div>
      <Status loading={q.loading && !q.data} error={q.error} empty={q.data?.data.length === 0}>
        <div className="scroll"><table>
          <thead><tr>{res.fields.map((f) => <th key={f.name}>{f.label}</th>)}<th>Actions</th></tr></thead>
          <tbody>{q.data?.data.map((row) => (
            <tr key={row.id}>
              {res.fields.map((f) => <td key={f.name}>{row[f.name]}</td>)}
              <td className="actions">
                <Link to={`/${res.path}/${row.id}`}>View</Link>
                <Link to={`/${res.path}/${row.id}/edit`}>Edit</Link>
                <button onClick={() => confirmDelete(() => api(`/${res.path}/${row.id}`, 'DELETE'), q.reload)}>Delete</button>
              </td>
            </tr>
          ))}</tbody>
        </table></div>
        <div className="bar">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {page} of {pages}</span>
          <button disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      </Status>
    </>
  );
}
