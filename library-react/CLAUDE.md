# CLAUDE.md

MERN book-list demo for the Chingu staff team, deployed on Railway as two services. `client/` and `server/` are independent pnpm packages: run pnpm from inside each. No tests.

## Rules

- Cross-origin session-cookie auth: don't change the cookie (`secure`, `sameSite: "none"`), CORS `credentials`, or client `credentials: "include"` settings. `CLIENT_URL` must exactly match the client's URL.
- Every book query is scoped by `{ userId: req.userId }`.
- Form input goes through `DOMPurify.sanitize` before state or server. Keep it.
- Never expose exception details (stack traces, raw error messages) or where secrets are stored, in responses, logs or UI. Return a generic `{ error: "message" }`.
- New mutations invalidate/update the `["books"]` / `["currentUser"]` query keys.

## Dependency maintenance

- Commit message: "Add override X >=Y. Maintenance."
- Overrides go in the `pnpm-workspace.yaml` of the package that pulls in the vulnerable dep. Keep the existing security settings there.
- Regenerate that package's lockfile with `pnpm install` afterwards.
