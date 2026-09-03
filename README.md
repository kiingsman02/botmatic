# Botmatic v0.1 Foundation

First implementation slice of the 200-layer Botmatic architecture.

## Start

```bash
cp .env.example .env
pnpm install
docker compose up -d
pnpm db:generate
pnpm db:migrate
pnpm dev
```

Web: http://localhost:3000
API health: http://localhost:3001/api/health

This slice establishes the monorepo, PostgreSQL/Prisma, Redis, organization/workspace/user/membership models, audit foundation, NestJS API and Next.js web shell.
