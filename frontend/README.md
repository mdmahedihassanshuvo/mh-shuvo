# Portfolio frontend

See [the project README](../README.md) for complete setup and testing instructions.

The entry point is `src/main.jsx`, which renders `App` and the router in `src/Route/Route.jsx`. Page components live in `src/components/pages/`; shared navigation and footer are in `src/components/common/`.

- `src/data/portfolio.js`: profile, project cards, skills, and the Google Drive resume URL.
- `src/services/api.js`: CSRF-protected contact API submission.
- `src/styles/globals.css` and `src/styles/theme.css`: responsive styles, theme tokens, logo and loading animation.
- `public/resume.html`: legacy local CV source (the active resume uses Google Drive).
- `public/mh-shuvo-cv.pdf`: legacy generated PDF.
- `tests/portfolio.spec.js` and `tests/appearance.spec.js`: desktop/mobile browser checks.

Run `npm run dev` alongside Django, or `npm run build` to write the built site into `backend/static/portfolio/`. After editing the CV, run `npm run build:cv` with a Playwright browser installed and rebuild.

Blog posts are managed in Django admin and loaded from `/api/blog/`. Only published posts are public; the database is not seeded with demo posts.

Project cards link to `/projects/:slug`. Their descriptions and detailed context, contributions, and references are configured in `projectStories` in `src/data/portfolio.js`.
