# ABH-19: Quick Notes

## Overview
Build a small full-stack "Quick Notes" app as a monorepo that deploys cleanly to Railway.

## Layout (required)
- `apps/frontend/`     — Next.js App Router, next ^14.2.35+, railway.toml
- `apps/backend/`      — Express + TypeScript + pg, listens 0.0.0.0 on process.env.PORT, railway.toml
- `database/schema.sql`
- `.zero-human/DEPLOY_MANIFEST.json`

## Product
- Page: list of notes (title + body), a form to add a note, delete button per note
- API:
  - GET  /api/notes
  - POST /api/notes        { title, body }
  - DELETE /api/notes/:id
- Table: notes: id uuid PK, title text, body text, created_at timestamptz
- schema.sql: CREATE TABLE IF NOT EXISTS + idempotent seed (ON CONFLICT DO NOTHING)
- Backend GET /health must return JSON { status, db } with db up/down
- Frontend calls backend via NEXT_PUBLIC_API_URL only (no hardcoded localhost URLs)
- CORS via ALLOWED_ORIGINS
- Wire UI buttons/forms to the real API → Postgres (no mock data)

## Ship
Architect → Grunt → Pedant → Scribe. Open a PR to main on the workspace GitHub repo.
