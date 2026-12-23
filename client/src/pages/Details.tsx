import { useParams } from 'react-router-dom';
import { useApi } from '../api';
import { Status } from '../components';
import { Resource, Row } from '../types';

export default function Details({ res }: { res: Resource }) {
  const { id } = useParams();
  const q = useApi<Row>(`/${res.path}/${id}`);
  return (
    <Status loading={q.loading} error={q.error}>
      <h1>{q.data?.[res.fields[0].name]}</h1>
      <dl>{res.fields.map((f) => <div key={f.name}><dt>{f.label}</dt><dd>{q.data?.[f.name]}</dd></div>)}</dl>
      <h2>Borrow history</h2>
      {q.data?.borrows?.length ? (
        <ul>{q.data.borrows.map((b) => (
          <li key={b.id}>{res.path === 'books' ? b.member.name : b.book.title}, due {new Date(b.dueDate).toLocaleDateString()} ({b.returnedAt ? 'returned' : 'on loan'})</li>
        ))}</ul>
      ) : <p>Nothing borrowed yet.</p>}
    </Status>
  );
}
