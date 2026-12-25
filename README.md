# Horizon Properties

A premium real estate website for Horizon Properties — architecturally significant homes,
private estates and investment property. Built with React, Vite, TypeScript and Tailwind CSS.

## Running locally

```bash
docker compose -f docker-compose.base44.yml up -d
```

The dev server is served on <http://localhost:3000> (Vite on port 5173 inside the container,
mounted from the source tree so edits hot-reload).

Without Docker:

```bash
npm install
npm run dev
```

## Checks

```bash
npm run typecheck   # tsc --noEmit
npm run build       # production bundle
```

Inside the sandbox run them through the container, e.g.
`docker compose -f docker-compose.base44.yml exec -T web npm run typecheck`.

## Structure

- `src/pages` — Home, Properties, PropertyDetail, About, Services, Team, Contact
- `src/components/home` — homepage sections (hero, about, featured, services, why, team, CTA)
- `src/components/property` — reusable property card, carousel, gallery, filters, favourite button
- `src/data/properties.ts` — typed property + agent records (swap this module for an API later)
- `src/data/site.ts` — navigation, services, team, stats, contact details
- `public/images` — WebP architectural photography

## Notes

- Favourites are stored in `localStorage` under `horizon:favourites`.
- Filter state is kept in the URL query string so results are linkable.
- `vite.config.ts` extends the dev-server host allowlist and HMR port only when
  `BASE44_PREVIEW_MODE=1`, so the sandbox preview can reach the server.
