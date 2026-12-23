import { Router } from 'express';
import { Member } from '@prisma/client';
import { z } from 'zod';
import { prisma } from '../prisma';
import { HttpError, idSchema, listQuery, Paginated } from '../errors';

const memberSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  email: z.string().trim().email('Invalid email'),
  course: z.string().trim().min(1, 'Course is required'),
});

export const members = Router();

members.get('/', async (req, res) => {
  const { search, page, limit } = listQuery.parse(req.query);
  const where = { OR: [{ name: { contains: search } }, { email: { contains: search } }] };
  const [data, total] = await Promise.all([
    prisma.member.findMany({ where, skip: (page - 1) * limit, take: limit, orderBy: { name: 'asc' } }),
    prisma.member.count({ where }),
  ]);
  const body: Paginated<Member> = { data, page, limit, total };
  res.json(body);
});

members.get('/:id', async (req, res) => {
  const member = await prisma.member.findUnique({
    where: { id: idSchema.parse(req.params.id) },
    include: { borrows: { include: { book: true } } },
  });
  if (!member) throw new HttpError(404, 'Member not found');
  res.json(member);
});

members.post('/', async (req, res) => {
  res.status(201).json(await prisma.member.create({ data: memberSchema.parse(req.body) }));
});

members.put('/:id', async (req, res) => {
  const id = idSchema.parse(req.params.id);
  res.json(await prisma.member.update({ where: { id }, data: memberSchema.parse(req.body) }));
});

members.delete('/:id', async (req, res) => {
  const id = idSchema.parse(req.params.id);
  if (await prisma.borrowRecord.count({ where: { memberId: id } }))
    throw new HttpError(400, 'Cannot delete a member that has borrow records');
  await prisma.member.delete({ where: { id } });
  res.status(204).end();
});
