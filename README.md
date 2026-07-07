# Notice Board

A full CRUD Notice Board built with Next.js (Pages Router), Prisma and a hosted Postgres database (Supabase), deployed on Vercel.

## Features

- List all notices as responsive cards (phone + desktop).
- Create and edit notices through a single shared form.
- Delete a notice with a confirmation dialog.
- Server-side validation on every write (required fields, valid category/priority, valid date) inside the `pages/api` route handlers — not just in the browser.
- Urgent notices are always sorted above Normal notices via a Prisma `orderBy`, with a red "Urgent" badge on the card.
- Optional image per notice (stored as a data URI in the database, so no separate storage service is required).

## Tech stack

- **Framework:** Next.js, Pages Router
- **Database access:** Prisma
- **Database:** Supabase (hosted Postgres, free tier)
- **Hosting:** Vercel (Hobby tier)
- **Styling:** Tailwind CSS

## Running locally

1. Clone the repo and install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your own Supabase connection strings (Project Settings → Database in the Supabase dashboard):
   ```bash
   cp .env.example .env
   ```
   - `DATABASE_URL` — the pooled connection string (port 6543).
   - `DIRECT_URL` — the direct connection string (port 5432), used for migrations.
3. Push the schema to your database:
   ```bash
   npx prisma migrate dev --name init
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open http://localhost:3000

## API

| Route                   | Method | Purpose                        |
| ------------------------ | ------ | ------------------------------- |
| `/api/notices`           | GET    | List notices (Urgent first, then most recent) |
| `/api/notices`           | POST   | Create a notice                |
| `/api/notices/[id]`      | GET    | Fetch a single notice           |
| `/api/notices/[id]`      | PUT    | Update a notice                |
| `/api/notices/[id]`      | DELETE | Delete a notice                 |

## One thing I would improve with more time

Store uploaded images in a proper object store (e.g. Supabase Storage) instead of as base64 data URIs in the database — that keeps row sizes small and would let images be cached/served by a CDN instead of bloating every API response.

## Where and how AI was used

This project was built with Claude (Anthropic's Claude Code), based on the assignment spec provided by Reno Platforms. Claude scaffolded the Next.js project structure, wrote the Prisma schema, the API routes with server-side validation, the React components/pages, and the Tailwind styling, and guided the Supabase/GitHub/Vercel setup. All generated code was reviewed before being run against the live database and deployed.
