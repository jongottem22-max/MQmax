# MQmax

Bilingual Next.js site for the Saint-Pierre, Réunion office. French is served at `/` and English at `/en`. Page text is in `src/content/` and the public phone number is in `src/lib/office.ts`.

## Run locally

Use Node.js 22 and npm:

```sh
npm ci
npm run dev
```

Run `npm run lint`, `npm run typecheck` and `npm run build` to check the site. `npm start` serves the production build.

## Server configuration

- `SITE_URL`: public origin for canonical links, social previews and the sitemap. Without it the server uses the request host.
- `DATABASE_URL` (optional, server only): PostgreSQL connection string for daily call-link tap totals. Leave unset to disable counting. Telephone links work without a database. To initialize a new database, set `DATABASE_URL` in the environment and run `npx drizzle-kit push` after reviewing the proposed changes.

Keep database credentials out of Git. Use the host's environment settings or an ignored local `.env` file.
