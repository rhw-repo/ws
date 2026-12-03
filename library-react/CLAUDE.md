# CLAUDE.md

Library React: a MERN book-list demo for the Chingu staff team. Tests to be added.

## Conventions

- Scope every book query by `{ userId: req.userId }`.
- Never expose exception details or where secrets are stored. Return a generic `{ error: "message" }`.
