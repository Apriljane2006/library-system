import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api, useApi } from '../api';
import { confirmDelete, Status } from '../components';
import { BorrowRecord } from '../types';

export default function Borrows() {
  const [status, setStatus] = useState('all');
  const q = useApi<BorrowRecord[]>(`/borrows?status=${status}`);
  async function giveBack(id: number) {
    try { await api(`/borrows/${id}/return`, 'PATCH'); q.reload(); } catch (e) { window.alert((e as Error).message); }
  }
  return (
    <>
      <h1>Borrow records</h1>
      <div className="bar">
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All</option><option value="active">On loan</option><option value="returned">Returned</option>
        </select>
        <Link className="btn" to="/borrows/new">Lend a book</Link>
      </div>
      <Status loading={q.loading} error={q.error} empty={q.data?.length === 0}>
        <div className="scroll"><table>
          <thead><tr><th>Book</th><th>Member</th><th>Due</th><th>Actions</th></tr></thead>
          <tbody>{q.data?.map((r) => (
            <tr key={r.id}>
              <td>{r.book.title}</td><td>{r.member.name}</td><td>{new Date(r.dueDate).toLocaleDateString()}</td>
              <td className="actions">
                {r.returnedAt ? <span>Returned</span> : <><button onClick={() => giveBack(r.id)}>Return</button><Link to={`/borrows/${r.id}/edit`}>Change due date</Link></>}
                <button onClick={() => confirmDelete(() => api(`/borrows/${r.id}`, 'DELETE'), q.reload)}>Delete</button>
              </td>
            </tr>
          ))}</tbody>
        </table></div>
      </Status>
    </>
  );
}
