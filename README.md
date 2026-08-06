# Students DB API

A REST API built with **Node.js**, **Express.js**, and **PostgreSQL** to manage student records, with JWT-based authentication and request validation.

This project is part of a structured backend development learning roadmap (JavaScript → Node.js → Express.js → PostgreSQL → REST APIs → Authentication → Validation). It was built with guidance from an AI coding mentor: concepts, code review, and debugging support were AI-assisted, while all code was written, tested, and understood by the author.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [Node.js](https://nodejs.org/) | JavaScript runtime |
| [Express.js](https://expressjs.com/) | Web framework for routing and middleware |
| [PostgreSQL](https://www.postgresql.org/) | Relational database |
| [pg (node-postgres)](https://node-postgres.com/) | PostgreSQL client for Node.js (connection pooling) |
| [dotenv](https://www.npmjs.com/package/dotenv) | Loads environment variables from a `.env` file |
| [bcrypt](https://www.npmjs.com/package/bcrypt) | Password hashing |
| [jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken) | JWT creation and verification |
| [express-validator](https://express-validator.github.io/docs/) | Request input validation |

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
    │   ├── loginController.js  # Register & login logic (bcrypt, JWT, validation)
    │   └── studentController.js# Student CRUD logic
    ├── middleware/
    │   └── auth.js             # JWT verification middleware
    └── routes/
        ├── index.js            # Combines all route files
        ├── login.js            # /register, /login routes + validation rules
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
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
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

Both endpoints validate the request body with `express-validator` before touching the database. Invalid input returns `400` with an `errors` array; it never reaches the database layer.

| Method | Endpoint | Description | Body (JSON) | Validation |
|---|---|---|---|---|
| POST | `/register` | Create a new user account | `{ "username", "email", "password" }` | `username`: required · `email`: required, valid email format · `password`: required, minimum 8 characters |
| POST | `/login` | Log in and receive a JWT access token | `{ "username", "password" }` | `username`: required · `password`: required (presence only — no format/length rules) |

Login returns a unified `401 Invalid username or password` for both a nonexistent username and an incorrect password, to avoid revealing which usernames exist in the system.

### Students (protected — requires a valid JWT)

All routes below require an `Authorization: Bearer <token>` header. Missing token → `401`. Invalid/expired token → `403`.

| Method | Endpoint | Description | Body (JSON) |
|---|---|---|---|
| GET | `/students` | Get all students | — |
| GET | `/students/:id` | Get a single student by ID | — |
| POST | `/students` | Create a new student | `{ "first_name", "last_name", "email", "age" }` |
| PUT | `/students/:id` | Update an existing student | `{ "first_name", "last_name", "email", "age" }` |
| DELETE | `/students/:id` | Delete a student by ID | — |

### Example Request (POST /register)

```json
{
  "username": "ali_hassan",
  "email": "ali.hassan@example.com",
  "password": "securepass123"
}
```

Response (`201`, password excluded):

```json
{
  "id": 3,
  "username": "ali_hassan",
  "email": "ali.hassan@example.com",
  "created_at": "2026-08-04T19:32:08.231Z"
}
```

### Example Request (POST /login)

```json
{
  "username": "ali_hassan",
  "password": "securepass123"
}
```

Response:

```json
{
  "message": "Welcome back",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Example Validation Error Response (400)

```json
{
  "errors": [
    {
      "type": "field",
      "msg": "Invalid value",
      "path": "password",
      "location": "body"
    }
  ]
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
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"ali_hassan","email":"ali@example.com","password":"securepass123"}'

# Protected route — requires a token from /login
curl http://localhost:3000/students \
  -H "Authorization: Bearer <your_token_here>"
```

---

## Notes

- This project is part of a structured backend development learning roadmap (JavaScript → Node.js → Express.js → PostgreSQL → REST APIs → JWT Authentication → Validation).
- Built with AI-assisted guidance (concept explanation, code review, and debugging support) as part of a mentored learning process. All code was written and tested by the author.
