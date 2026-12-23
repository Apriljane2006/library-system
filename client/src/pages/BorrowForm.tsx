import { FormEvent, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api, useApi } from '../api';
import { Status } from '../components';
import { Book, Member, Paginated } from '../types';

export default function BorrowForm() {
  const { id } = useParams();
  const nav = useNavigate();
  const b = useApi<Paginated<Book>>('/books?limit=100');
  const m = useApi<Paginated<Member>>('/members?limit=100');
  const [bookId, setBookId] = useState('');
  const [memberId, setMemberId] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!dueDate || (!id && (!bookId || !memberId))) return setError('Please fill in all fields.');
    try {
      if (id) await api(`/borrows/${id}`, 'PUT', { dueDate });
      else await api('/borrows', 'POST', { bookId: Number(bookId), memberId: Number(memberId), dueDate });
      nav('/borrows');
    } catch (err) { setError((err as Error).message); }
  }

  return (
    <Status loading={b.loading || m.loading} error={b.error || m.error}>
      <form onSubmit={save} noValidate>
        <h1>{id ? 'Change due date' : 'Lend a book'}</h1>
        {error && <p className="error">{error}</p>}
        {!id && <>
          <label>Book<select value={bookId} onChange={(e) => setBookId(e.target.value)}>
            <option value="">Choose a book</option>{b.data?.data.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}
          </select></label>
          <label>Member<select value={memberId} onChange={(e) => setMemberId(e.target.value)}>
            <option value="">Choose a member</option>{m.data?.data.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select></label>
        </>}
        <label>Due date<input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} /></label>
        <button className="btn">Save</button>
      </form>
    </Status>
  );
}
