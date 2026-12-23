# Entity Relationship Diagram

```mermaid
erDiagram
  Book ||--o{ BorrowRecord : "is borrowed in"
  Member ||--o{ BorrowRecord : has
  Book { int id PK
    string title
    string author
    string isbn UK
    int copies }
  Member { int id PK
    string name
    string email UK
    string course }
  BorrowRecord { int id PK
    int bookId FK
    int memberId FK
    datetime borrowedAt
    datetime dueDate
    datetime returnedAt "nullable" }
```
