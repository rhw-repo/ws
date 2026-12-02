# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A MERN demo app, built for the Chingu staff team. Users register or log in, then manage a personal list of books, each tagged with a status (`to-read` / `reading` / `finished`). It is deployed on Railway as two separate services, `client` and `server`.

There are two independent packages, `client/` (React + Vite) and `server/` (Express + Mongoose). Each has its own `package.json`, `pnpm-lock.yaml` and `pnpm-workspace.yaml`, so run pnpm commands from inside the package directory.

## Commands

Client (`cd client`):
- `pnpm dev`: Vite dev server
- `pnpm build`: production build to `dist/`
- `pnpm lint`: ESLint (flat config in `eslint.config.js`)
- `pnpm start`: `vite preview` bound to `0.0.0.0:$PORT` (used by Railway)

Server (`cd server`):
- `pnpm dev`: `node --watch server.js`
- `pnpm start`: `node server.js`

There is no test suite and no test runner in either package. The server has no lint script.

## Environment variables

These are loaded with `dotenv`. `.env*` files are gitignored.
- Server: `MONGO_URI`, `PORT`, `CLIENT_URL` (the CORS origin, which must exactly match the client's URL), `SESSION_SECRET`, `NODE_ENV`
- Client: `VITE_API_URL` (the server's base URL)

## Architecture

**Auth is session-cookie based, not token based.** `express-session` stores sessions in MongoDB via `connect-mongo`. Login and register set `req.session.userId`. On every request, the client sends `credentials: "include"`, and the server's CORS setup has `credentials: true`. In production, the cookie is `secure` with `sameSite: "none"`, because client and server are on different origins. Changing any of these settings breaks cross-origin auth.

**The server** (`server/`) is ESM, uses Express 5, and is mounted in `server.js`:
- `/auth` (`routes/auth.js`): register, login, logout and `me`. Inputs are validated with `express-validator` chains, followed by the shared `middleware/validate.js`, which returns `400 { errors: [...] }`. Passwords are hashed with bcrypt.
- `/books` (`routes/books.js`): full CRUD behind `router.use(requireAuth)`. `requireAuth` copies `req.session.userId` to `req.userId`, and every query is scoped by `{ userId: req.userId }`. Keep that scoping on any new book query.
- Errors are returned as `{ error: "message" }`.

**The client** (`client/src/`) follows a layered data flow:
- `api/*.js`: plain `fetch` wrappers that read `import.meta.env.VITE_API_URL` and throw `Error(data.error)` when the response is not OK.
- `hooks/use*.js`: one TanStack Query hook per operation. The query keys are `["books"]` and `["currentUser"]`. Mutations invalidate or update these keys on success, so a new mutation should follow the same pattern.
- `components/ProtectedRoute.jsx`: gates routes on `useCurrentUser()`, redirecting to `/login` when there is no user.
- `App.jsx`: routes, nested under a shared `Layout`.
- Styling uses Tailwind v4 through the `@tailwindcss/vite` plugin, so there is no `tailwind.config` file.
- User input in forms is passed through `DOMPurify.sanitize` before it is stored in state or sent to the server (`BookForm`, `Login`, `Register`).

## Dependency maintenance

Most commits are dependency-security maintenance. Their messages use the form "Add override X >=Y. Maintenance."
- Security overrides go in the `overrides:` block of the `pnpm-workspace.yaml` of the package that actually pulls in the vulnerable dependency, either `client/` or `server/`.
- Each workspace file also sets `minimumReleaseAge`, `trustPolicy: no-downgrade`, `blockExoticSubdeps` and an `allowBuilds` allowlist. Keep these settings when editing the file.
- After changing an override, the matching package's `pnpm-lock.yaml` needs regenerating with `pnpm install` in that package.
