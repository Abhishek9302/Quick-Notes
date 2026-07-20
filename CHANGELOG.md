# Changelog

## [1.0.0] - 2026-07-20

### Added
- Full-stack Quick Notes app (ABH-19)
- Next.js 14 frontend with note list, create form, and delete action
- Express + TypeScript backend with Postgres persistence
- REST API: `GET /api/notes`, `POST /api/notes`, `DELETE /api/notes/:id`
- Health endpoint: `GET /health` returning `{ status, db }`
- Idempotent database schema with seed data
- Railway deployment configs (`railway.toml`) for both frontend and backend
