export interface Book { id: number; title: string; author: string; isbn: string; copies: number; }
export interface Member { id: number; name: string; email: string; course: string; }
export interface BorrowRecord { id: number; bookId: number; memberId: number; borrowedAt: string; dueDate: string; returnedAt: string | null; book: Book; member: Member; }
export interface Paginated<T> { data: T[]; page: number; limit: number; total: number; }
export type Row = Record<string, string | number> & { id: number; borrows?: BorrowRecord[] };
export interface Field { name: string; label: string; type: 'text' | 'email' | 'number'; }
export interface Resource { path: 'books' | 'members'; title: string; one: string; fields: Field[]; }
