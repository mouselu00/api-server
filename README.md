# Hono + Drizzle + Zod API Server

This project is a simple REST API server built with a modern, type-safe TypeScript stack. It serves as a practical example and learning resource for building high-performance APIs.

## ✨ Tech Stack

This project demonstrates the integration of several powerful tools:

- **[Bun](https://bun.sh/)**: A fast all-in-one JavaScript runtime, bundler, test runner, and package manager used to run the server.
- **[Hono](https://hono.dev/)**: A small, simple, and ultrafast web framework for building the API endpoints.
- **[Drizzle ORM](https://orm.drizzle.team/)**: A next-generation TypeScript ORM used for type-safe database queries and schema management.
- **[SQLite](https://www.sqlite.org/index.html)**: A lightweight, file-based SQL database.
- **[Zod](https://zod.dev/)**: A TypeScript-first schema declaration and validation library, used here to validate request data and generate schemas from our database types.
- **[hono-openapi](https://github.com/honojs/middleware/tree/main/packages/hono-openapi)**: Hono middleware for generating an OpenAPI 3.0 specification from your route definitions.
- **[@scalar/hono-api-reference](https://github.com/scalar/scalar)**: Hono middleware to display beautiful, interactive API documentation from the OpenAPI spec.

## 📂 Project Structure

```
api-server/
├── src/
│   ├── db/
│   │   ├── client.ts   # Initializes the Drizzle client and connects to SQLite.
│   │   └── schema.ts   # Defines the database schema with Drizzle and validation schemas with Zod.
│   └── index.ts        # Main application entry point. Defines all API routes and sets up middleware.
├── .env.example        # Example environment variables.
├── package.json
└── dev.db              # The SQLite database file (created on first run).
```

## 🚀 Getting Started

### 1. Prerequisites

Ensure you have [Bun](https://bun.sh/docs/installation) installed on your system.

### 2. Install Dependencies

Clone the repository and install the dependencies using Bun.

```sh
bun install
```

### 3. Environment Variables

This project uses an environment variable to specify the database file. Create a `.env` file in the root of the project and add the following:

```env
# .env
DB_FILE_NAME=dev.db
```

### 4. Run the Development Server

Start the server in development mode. It will automatically reload on file changes.

```sh
bun run dev
```

The server will be running at `http://localhost:3000`.

## 📖 API Endpoints

You can explore the API interactively by visiting the Scalar documentation page:

- **http://localhost:3000/scalar**

Here is a summary of the available endpoints:

| Method   | Path            | Description                                                                                 |
| -------- | --------------- | ------------------------------------------------------------------------------------------- |
| `GET`    | `/users`        | Get a list of all users. Can be filtered by query parameters like `id`, `name`, or `email`. |
| `POST`   | `/users`        | Create a new user.                                                                          |
| `PUT`    | `/users`        | Update an existing user's details.                                                          |
| `DELETE` | `/users/:id`    | Delete a user by their ID.                                                                  |
| `GET`    | `/openapi.json` | Get the raw OpenAPI 3.0 specification for the API.                                          |

## 🎓 Learning Goals

By exploring this codebase, you can learn how to:

- Build a fast and lightweight REST API with Hono.
- Define a database schema and perform type-safe SQL queries using Drizzle ORM.
- Use Zod to create robust validation schemas for request inputs (`query`, `json`, `param`).
- Automatically generate validation schemas from Drizzle schemas using `drizzle-zod`.
- Integrate middleware in Hono for validation and OpenAPI documentation.
- Serve interactive API documentation directly from your application.
