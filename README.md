# Quick Notes

A minimal full-stack notes app built as a Railway-ready monorepo.

## Structure

```
apps/frontend/   — Next.js 14 (App Router) + Tailwind CSS
apps/backend/    — Express + TypeScript + node-postgres
database/        — Postgres schema and seed
```

## Features

- List notes (title + body + created_at)
- Add a new note via form
- Delete a note
- Health check endpoint (`GET /health`) with DB status
- CORS configured via `ALLOWED_ORIGINS`
- Idempotent schema + seed in `database/schema.sql`

## Environment Variables

### Frontend

| Variable            | Description                     |
|---------------------|---------------------------------|
| `NEXT_PUBLIC_API_URL` | Backend base URL (no trailing slash) |

### Backend

| Variable            | Description                     |
|---------------------|---------------------------------|
| `PORT`              | HTTP port (default: 3001)       |
| `DATABASE_URL`      | Postgres connection string      |
| `ALLOWED_ORIGINS`   | Comma-separated CORS origins    |

## Local Development

```bash
# 1. Start Postgres and set DATABASE_URL

# 2. Install & run backend
cd apps/backend
npm install
npm run dev

# 3. Install & run frontend
cd apps/frontend
npm install
npm run dev
```

## Railway Deployment

Both `apps/frontend` and `apps/backend` include `railway.toml` for Railway deploys. Connect the same project to a Postgres service and set the environment variables above.
