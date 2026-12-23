import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../prisma';
import { HttpError, idSchema } from '../errors';

const dueDate = z.coerce.date().refine((d) => d > new Date(), 'Due date must be in the future');
const createSchema = z.object({ bookId: idSchema, memberId: idSchema, dueDate });
const updateSchema = z.object({ dueDate });
const querySchema = z.object({ status: z.enum(['all', 'active', 'returned']).default('all') });
const include = { book: true, member: true };

export const borrows = Router();

borrows.get('/', async (req, res) => {
  const { status } = querySchema.parse(req.query);
  const where = status === 'all' ? {} : { returnedAt: status === 'active' ? null : { not: null } };
  res.json(await prisma.borrowRecord.findMany({ where, include, orderBy: { borrowedAt: 'desc' } }));
});

borrows.get('/:id', async (req, res) => {
  const record = await prisma.borrowRecord.findUnique({ where: { id: idSchema.parse(req.params.id) }, include });
  if (!record) throw new HttpError(404, 'Borrow record not found');
  res.json(record);
});

borrows.post('/', async (req, res) => {
  const data = createSchema.parse(req.body);
  const book = await prisma.book.findUnique({ where: { id: data.bookId } });
  if (!book) throw new HttpError(404, 'Book not found');
  if (!(await prisma.member.findUnique({ where: { id: data.memberId } })))
    throw new HttpError(404, 'Member not found');
  const out = await prisma.borrowRecord.count({ where: { bookId: book.id, returnedAt: null } });
  if (out >= book.copies) throw new HttpError(400, 'No available copies');
  res.status(201).json(await prisma.borrowRecord.create({ data, include }));
});

borrows.put('/:id', async (req, res) => {
  const id = idSchema.parse(req.params.id);
  res.json(await prisma.borrowRecord.update({ where: { id }, data: updateSchema.parse(req.body), include }));
});

borrows.patch('/:id/return', async (req, res) => {
  const id = idSchema.parse(req.params.id);
  const record = await prisma.borrowRecord.findUnique({ where: { id } });
  if (!record) throw new HttpError(404, 'Borrow record not found');
  if (record.returnedAt) throw new HttpError(400, 'Already returned');
  res.json(await prisma.borrowRecord.update({ where: { id }, data: { returnedAt: new Date() }, include }));
});

borrows.delete('/:id', async (req, res) => {
  await prisma.borrowRecord.delete({ where: { id: idSchema.parse(req.params.id) } });
  res.status(204).end();
});
