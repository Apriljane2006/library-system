import { Resource } from './types';
export const books: Resource = { path: 'books', title: 'Books', one: 'book', fields: [
  { name: 'title', label: 'Title', type: 'text' }, { name: 'author', label: 'Author', type: 'text' },
  { name: 'isbn', label: 'ISBN', type: 'text' }, { name: 'copies', label: 'Copies', type: 'number' } ] };
export const members: Resource = { path: 'members', title: 'Members', one: 'member', fields: [
  { name: 'name', label: 'Name', type: 'text' }, { name: 'email', label: 'Email', type: 'email' },
  { name: 'course', label: 'Course', type: 'text' } ] };
