import { Link } from 'react-router-dom';
import { useApi } from '../api';
import { Status } from '../components';
import { Book, BorrowRecord, Member, Paginated } from '../types';

export default function Home() {
  const b = useApi<Paginated<Book>>('/books');
  const m = useApi<Paginated<Member>>('/members');
  const r = useApi<BorrowRecord[]>('/borrows?status=active');
  return (
    <Status loading={b.loading || m.loading || r.loading} error={b.error || m.error || r.error}>
      <h1>Library desk</h1>
      <ul className="stats">
        <li><Link to="/books"><b>{b.data?.total}</b> books</Link></li>
        <li><Link to="/members"><b>{m.data?.total}</b> members</Link></li>
        <li><Link to="/borrows"><b>{r.data?.length}</b> on loan</Link></li>
      </ul>
    </Status>
  );
}
