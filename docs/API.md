# API documentation
Base URL: `http://localhost:4000/api`

| Method | Endpoint | Request body | Status codes |
|---|---|---|---|
| GET | /books?search=&page=&limit= | none | 200, 400 |
| GET | /books/:id | none | 200, 400, 404 |
| POST | /books | title, author, isbn, copies | 201, 400 |
| PUT | /books/:id | title, author, isbn, copies | 200, 400, 404 |
| DELETE | /books/:id | none | 204, 400, 404 |
| GET | /members?search=&page=&limit= | none | 200, 400 |
| GET | /members/:id | none | 200, 400, 404 |
| POST | /members | name, email, course | 201, 400 |
| PUT | /members/:id | name, email, course | 200, 400, 404 |
| DELETE | /members/:id | none | 204, 400, 404 |
| GET | /borrows?status=all, active or returned | none | 200, 400 |
| GET | /borrows/:id | none | 200, 400, 404 |
| POST | /borrows | bookId, memberId, dueDate | 201, 400, 404 |
| PUT | /borrows/:id | dueDate | 200, 400, 404 |
| PATCH | /borrows/:id/return | none | 200, 400, 404 |
| DELETE | /borrows/:id | none | 204, 400, 404 |

Any unexpected server error returns 500.

## Sample responses
GET /books (200)

    {"data":[{"id":1,"title":"Noli Me Tangere","author":"Jose Rizal","isbn":"9780000000001","copies":3}],"page":1,"limit":10,"total":1}

GET /members/1 (200)

    {"id":1,"name":"Juan Dela Cruz","email":"juan@example.com","course":"BSIT","borrows":[]}

POST /borrows (201)

    {"id":1,"bookId":1,"memberId":1,"borrowedAt":"2026-12-23T06:00:00.000Z","dueDate":"2027-01-15T00:00:00.000Z","returnedAt":null,"book":{"id":1,"title":"Noli Me Tangere"},"member":{"id":1,"name":"Juan Dela Cruz"}}

POST /books with empty title (400)

    {"error":"Validation failed","details":{"title":["Title is required"]}}
