# Express Database CRUD Examples

This project demonstrates complete CRUD operations for three database types using one Express API:

- PostgreSQL relational data with Sequelize
- MongoDB document data with Mongoose
- Redis key-value/hash data with ioredis

The old in-memory example was removed because it did not use a database.

## Setup

Create `src/.env` with your local connection settings:

```env
PORT=3000
POSTGRES_DB=todo_db
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
MONGO_URI=mongodb://localhost:27017/todo_db
REDIS_URL=redis://localhost:6379
```

Install dependencies and start the server:

```bash
npm install
npm run dev
```

## PostgreSQL: Products

Business scenario: store inventory products in a relational table.

Data model:

- `id`: auto-increment integer primary key
- `name`: product name
- `category`: product category
- `price`: decimal price
- `stock`: inventory quantity

Sample records:

```bash
curl -X POST http://localhost:3000/postgres/products/seed
```

CRUD endpoints:

```bash
# Create
curl -X POST http://localhost:3000/postgres/products \
  -H "Content-Type: application/json" \
  -d '{"name":"USB-C Hub","category":"Electronics","price":39.99,"stock":25}'

# Read all
curl http://localhost:3000/postgres/products?page=1&limit=10

# Read one
curl http://localhost:3000/postgres/products/1

# Update
curl -X PUT http://localhost:3000/postgres/products/1 \
  -H "Content-Type: application/json" \
  -d '{"stock":40,"price":34.99}'

# Delete
curl -X DELETE http://localhost:3000/postgres/products/1
```

## MongoDB: Students

Business scenario: manage student records as flexible documents.

Data model:

- `name`: student full name
- `age`: student age
- `grade`: current grade/result
- `email`: unique student email
- `createdAt` and `updatedAt`: timestamps

Sample records:

```bash
curl -X POST http://localhost:3000/mongo/students/seed
```

CRUD endpoints:

```bash
# Create
curl -X POST http://localhost:3000/mongo/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Liam Brown","age":21,"grade":"B","email":"liam.brown@example.com"}'

# Read all
curl http://localhost:3000/mongo/students?page=1&limit=10

# Read one
curl http://localhost:3000/mongo/students/STUDENT_ID

# Update
curl -X PUT http://localhost:3000/mongo/students/STUDENT_ID \
  -H "Content-Type: application/json" \
  -d '{"grade":"A"}'

# Delete
curl -X DELETE http://localhost:3000/mongo/students/STUDENT_ID
```

## Redis: Posts

Business scenario: store short announcement posts as Redis hashes, with a Redis set used as the post index.

Data model:

- `post:{id}` hash: `id`, `title`, `content`, `author`, `createdAt`
- `posts:index` set: all saved post IDs
- `posts:counter` integer: next ID counter

Sample records:

```bash
curl -X POST http://localhost:3000/redis/posts/seed
```

CRUD endpoints:

```bash
# Create
curl -X POST http://localhost:3000/redis/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"Holiday Hours","content":"The store closes at 5 PM on Friday.","author":"Olivia Smith"}'

# Read all
curl http://localhost:3000/redis/posts

# Read one
curl http://localhost:3000/redis/posts/1

# Update
curl -X PUT http://localhost:3000/redis/posts/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Holiday Hours"}'

# Delete
curl -X DELETE http://localhost:3000/redis/posts/1
```
