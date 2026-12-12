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

## GitHub Pages (static)

`npm run build:pages` produces `out/` for the root of the custom domain in `public/CNAME`. The export includes `/`, `/en/`, and a `/fr/` alias for older links. It uses local fonts and images and makes no requests to the optional tap counter. Don't publish this build at a `/MQmax/` subpath.

The images in `public/images/` ship with the site. The French pages (`/` and `/fr/`) use `share-fr.jpg` for link previews; `/en/` uses `share-en.jpg`. Keep the JPEGs at 1200 × 630 to match the Open Graph metadata. After changing images, rebuild and run `npm run check:pages` to check for missing or empty files.

| File | Purpose |
| --- | --- |
| `reunion-work-from-home.webp` | Main photograph |
| `orientation.webp` | Orientation session |
| `remote-work.webp` | Eligibility section |
| `share-fr.jpg`, `share-en.jpg` | French and English link previews (1200 × 630) |

### Publishing

1. On the default branch, confirm `npm ci`, `npm run build:pages`, and `npm run check:pages` pass. Pushing code does not publish the site.
2. Verify ownership of `teletravail974.com` in the owner's GitHub Pages settings. In the repository under **Settings → Pages**, choose **GitHub Actions** and save `teletravail974.com` as the custom domain. `public/CNAME` configures the build but does not claim the domain on GitHub.
3. Run **Actions → Publish website → Run workflow** on the default branch. The manual workflow checks the Pages host and files before deploying only `out/`.
4. After GitHub accepts the domain and the deployment succeeds, point the apex `@` to the GitHub Pages A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`. For `www`, use a CNAME to `jongottem22-max.github.io` (no path). Preserve unrelated records such as mail settings. Enable **Enforce HTTPS** once the certificate is ready.
