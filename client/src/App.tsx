import { NavLink, Route, Routes } from 'react-router-dom';
import { books, members } from './config';
import Home from './pages/Home';
import List from './pages/List';
import Details from './pages/Details';
import Form from './pages/Form';
import Borrows from './pages/Borrows';
import BorrowForm from './pages/BorrowForm';

export default function App() {
  return (
    <>
      <nav><NavLink to="/">Home</NavLink><NavLink to="/books">Books</NavLink><NavLink to="/members">Members</NavLink><NavLink to="/borrows">Borrows</NavLink></nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {[books, members].flatMap((r) => [
            <Route key={r.path} path={`/${r.path}`} element={<List key={r.path} res={r} />} />,
            <Route key={`${r.path}-new`} path={`/${r.path}/new`} element={<Form key={`${r.path}-new`} res={r} />} />,
            <Route key={`${r.path}-view`} path={`/${r.path}/:id`} element={<Details key={r.path} res={r} />} />,
            <Route key={`${r.path}-edit`} path={`/${r.path}/:id/edit`} element={<Form key={`${r.path}-edit`} res={r} />} />,
          ])}
          <Route path="/borrows" element={<Borrows />} />
          <Route path="/borrows/new" element={<BorrowForm />} />
          <Route path="/borrows/:id/edit" element={<BorrowForm />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </>
  );
}
