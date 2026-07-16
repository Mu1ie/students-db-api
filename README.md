# Students DB API

A simple REST API built with **Node.js**, **Express.js**, and **PostgreSQL** to manage student records (CRUD operations).

This project was built manually as part of a backend development learning roadmap. **No AI tool was used to write the code** — it was written and debugged by the author while learning Express and PostgreSQL integration.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [Node.js](https://nodejs.org/) | JavaScript runtime |
| [Express.js](https://expressjs.com/) | Web framework for routing and middleware |
| [PostgreSQL](https://www.postgresql.org/) | Relational database |
| [pg (node-postgres)](https://node-postgres.com/) | PostgreSQL client for Node.js (uses connection Pooling) |
| [dotenv](https://www.npmjs.com/package/dotenv) | Loads environment variables from a `.env` file |

---

## Project Structure

```
students-db-api/
├── .gitignore
├── package.json
├── package-lock.json
└── src/
    ├── server.js               # App entry point, server setup
    ├── db.js                   # PostgreSQL connection (Pool)
    ├── controllers/
    │   ├── loginController.js  # Register & login logic (bcrypt, JWT)
    │   └── studentController.js# Student CRUD logic
    ├── middleware/
    │   └── auth.js             # JWT verification middleware
    └── routes/
        ├── index.js            # Combines all route files
        ├── login.js            # /register, /login routes
        └── students.js         # Protected student CRUD routes
```

---

## Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18 or higher) — [Download](https://nodejs.org/)
- **PostgreSQL** installed and running locally — [Download](https://www.postgresql.org/download/)
- **npm** (comes with Node.js)

---

## Database Setup

1. Create a PostgreSQL database (using `psql` or pgAdmin).
2. Create the `students` table:

```sql
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    age INTEGER NOT NULL
);
```

3. Create the `users` table (for authentication):

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);
```

---

## Installation & Setup

1. **Clone the repository**

```bash
git clone https://github.com/Mu1ie/students-db-api.git
cd students-db-api
```

2. **Install dependencies**

```bash
npm install
```

3. **Create a `.env` file** in the project root with the following variables:

```env
DB_USER=your_postgres_username
DB_HOST=localhost
DB_NAME=your_database_name
DB_PASSWORD=your_postgres_password
DB_PORT=5432
SECRET_KEY=your_jwt_secret_key
```

4. **Run the server**

```bash
node src/server.js
```

The server will start at:

```
http://localhost:3000/
```

---

## API Endpoints

### Authentication (public — no token required)

| Method | Endpoint | Description | Body (JSON) |
|---|---|---|---|
| POST | `/register` | Create a new user account | `{ "username", "password" }` |
| POST | `/login` | Log in and receive a JWT access token | `{ "username", "password" }` |

### Students (protected — requires a valid JWT)

All routes below require an `Authorization: Bearer <token>` header. Missing token → `401`. Invalid/expired token → `403`.

| Method | Endpoint | Description | Body (JSON) |
|---|---|---|---|
| GET | `/students` | Get all students | — |
| GET | `/students/:id` | Get a single student by ID | — |
| POST | `/students` | Create a new student | `{ "first_name", "last_name", "email", "age" }` |
| PUT | `/students/:id` | Update an existing student | `{ "first_name", "last_name", "email", "age" }` |
| DELETE | `/students/:id` | Delete a student by ID | — |

### Example Request (POST /login)

```json
{
  "username": "ali_hassan",
  "password": "your_password"
}
```

Response:

```json
{
  "message": "Welcome back",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Example Request (POST /students)

```json
{
  "first_name": "Ali",
  "last_name": "Hassan",
  "email": "ali.hassan@example.com",
  "age": 21
}
```

---

## Testing the API

You can test the endpoints using [Postman](https://www.postman.com/) or `curl`.

```bash
# Public route
curl http://localhost:3000/login

# Protected route — requires a token from /login
curl http://localhost:3000/students \
  -H "Authorization: Bearer <your_token_here>"
```

---

## Notes

- This project is part of a structured backend development learning roadmap (JavaScript → Node.js → Express.js → PostgreSQL → REST APIs).
- All code was written manually for learning purposes, without AI code generation.
