import { ErrorRequestHandler } from 'express';
import { Prisma } from '@prisma/client';
import { z, ZodError } from 'zod';

export class HttpError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

export const idSchema = z.coerce.number().int().positive();

export const listQuery = z.object({
  search: z.string().trim().default(''),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export interface Paginated<T> { data: T[]; page: number; limit: number; total: number; }

export const errorHandler: ErrorRequestHandler = (err: unknown, _req, res, _next) => {
  if (err instanceof ZodError) {
    res.status(400).json({ error: 'Validation failed', details: err.flatten().fieldErrors });
  } else if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.message });
  } else if (err instanceof SyntaxError) {
    res.status(400).json({ error: 'Invalid JSON' });
  } else if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
    res.status(400).json({ error: 'That value already exists (ISBN or email)' });
  } else if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
    res.status(404).json({ error: 'Record not found' });
  } else {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
