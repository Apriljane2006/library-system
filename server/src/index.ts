import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { books } from './routes/books';
import { members } from './routes/members';
import { borrows } from './routes/borrows';
import { errorHandler } from './errors';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/books', books);
app.use('/api/members', members);
app.use('/api/borrows', borrows);
app.use((_req, res) => { res.status(404).json({ error: 'Route not found' }); });
app.use(errorHandler);

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => console.log(`API running on http://localhost:${port}`));
