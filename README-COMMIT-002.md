# Botmatic Commit #2 — Identity Core

Adds user registration, login, JWT access tokens, rotating refresh tokens, logout, and protected `/api/v1/users/me`.

## Apply
Copy this archive into the root of `botmatic-commit-001`, replacing files, then run:

```bash
pnpm install
pnpm --filter @botmatic/database exec prisma generate
pnpm --filter @botmatic/database exec prisma migrate dev --name identity_core
pnpm dev
```
