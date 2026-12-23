import { Router } from 'express';
import { Book } from '@prisma/client';
import { z } from 'zod';
import { prisma } from '../prisma';
import { HttpError, idSchema, listQuery, Paginated } from '../errors';

const bookSchema = z.object({
  title: z.string().trim().min(1, 'Title is required'),
  author: z.string().trim().min(1, 'Author is required'),
  isbn: z.string().trim().min(10, 'ISBN must be at least 10 characters'),
  copies: z.number().int().min(0, 'Copies cannot be negative'),
});

export const books = Router();

books.get('/', async (req, res) => {
  const { search, page, limit } = listQuery.parse(req.query);
  const where = { OR: [{ title: { contains: search } }, { author: { contains: search } }] };
  const [data, total] = await Promise.all([
    prisma.book.findMany({ where, skip: (page - 1) * limit, take: limit, orderBy: { title: 'asc' } }),
    prisma.book.count({ where }),
  ]);
  const body: Paginated<Book> = { data, page, limit, total };
  res.json(body);
});

books.get('/:id', async (req, res) => {
  const book = await prisma.book.findUnique({
    where: { id: idSchema.parse(req.params.id) },
    include: { borrows: { include: { member: true } } },
  });
  if (!book) throw new HttpError(404, 'Book not found');
  res.json(book);
});

books.post('/', async (req, res) => {
  res.status(201).json(await prisma.book.create({ data: bookSchema.parse(req.body) }));
});

books.put('/:id', async (req, res) => {
  const id = idSchema.parse(req.params.id);
  const data = bookSchema.parse(req.body);
  const out = await prisma.borrowRecord.count({ where: { bookId: id, returnedAt: null } });
  if (data.copies < out) throw new HttpError(400, `${out} copies are currently borrowed`);
  res.json(await prisma.book.update({ where: { id }, data }));
});

books.delete('/:id', async (req, res) => {
  const id = idSchema.parse(req.params.id);
  if (await prisma.borrowRecord.count({ where: { bookId: id } }))
    throw new HttpError(400, 'Cannot delete a book that has borrow records');
  await prisma.book.delete({ where: { id } });
  res.status(204).end();
});
