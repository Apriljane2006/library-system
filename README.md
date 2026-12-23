# Library Borrowing System

A web app for managing books, members and borrow records, replacing manual logbooks.

## Features
- Create, view, edit and delete books, members and borrow records
- Lend and return books with a copy availability check
- Server-side search and pagination (books, members) and status filter (borrows)
- Client-side and server-side validation

## Tech stack
React, TypeScript, React Router, Vite | Express, TypeScript, Zod | MySQL, Prisma

## Setup
Requires Node.js and MySQL (XAMPP).

Server:

    cd server
    npm install
    cp .env.example .env
    npm run db:push
    npm run seed
    npm run dev

Client (second terminal):

    cd client
    npm install
    cp .env.example .env
    npm run dev

Open http://localhost:5173

## .env.example
Server: `PORT=4000`, `DATABASE_URL="mysql://root:@localhost:3306/library_db"`
Client: `VITE_API_URL=http://localhost:4000/api`

## Documentation
See `docs/API.md`, `docs/ERD.md` and `docs/postman_collection.json`.

## Member roles
- (Name 1): (role)
- (Name 2): (role)
