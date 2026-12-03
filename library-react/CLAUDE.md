# CLAUDE.md

Library React: a MERN book-list demo for the Chingu staff team. Tests to be added.

## Conventions

- Scope every book query by `{ userId: req.userId }`.
- Never expose exception details or where secrets are stored. Return a generic `{ error: "message" }`.

## Key files

- `server/server.js`: app setup, mounts routes
- `server/routes/auth.js`: register, login, logout, current user
- `server/routes/books.js`: book CRUD, user-scoped
- `server/middleware/`: auth guard, validation errors
- `server/models/`: Mongoose book and user models
- `client/src/App.jsx`: routes
- `client/src/api/`: fetch wrappers
- `client/src/hooks/`: one TanStack Query hook per operation
