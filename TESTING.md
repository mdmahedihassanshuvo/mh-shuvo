# Verification

## GitHub Pages release preparation

- Backend suite: **18 passed**, including static blog export that excludes drafts.
- Custom-domain GitHub Pages build: passed.
- Static-build desktop/mobile browser checks: **2 passed**, including hash-route navigation and refresh, exported empty Blog, direct-email contact, theme persistence, and no Django API requests.
- The existing `shuvocse.pro.bd` custom domain is retained at the owner's request. Its DNS/HTTPS issue is separate from deployment verification.
- Implementation audit notes and source-history caches remain local and ignored; public source documentation contains no private implementation patches.

## Commit-backed contribution highlights

- Reviewed authored implementation histories and selected patches for RCC, Skyhawk Mobile, and Tiger One, plus selected My Rajshahi mobile changes. Public attribution boundaries are recorded in `CONTENT_SOURCES.md`; detailed private audit notes remain local.
- Key contributions now appear directly on project cards; notifications/location and other supporting work remain in detail pages.
- Six targeted desktop/mobile browser checks passed, covering visible highlights, filters/search, route refresh, all project detail pages, navigation, themes, and layout overflow. The frontend production build passed.
- Updated desktop/mobile card previews were visually inspected. Company source repositories were read only; private review caches are ignored by Git.

## Full-site wording review

- Reviewed the homepage, bio, experience, education, project cards and detail pages, blog, contact page, footer, loading screen, metadata, and legacy footer copy.
- Replaced generic slogans and repeated uses of “code” with specific descriptions of the owner's role, technologies, education, and documented contributions. No new qualifications or results were added.
- Production frontend build passed; **14 desktop/mobile browser checks passed**. The unchanged real contact-submission test was excluded from this wording review.
- Visually inspected the updated homepage at desktop/mobile widths and captured About and Blog previews. The source whitespace check passed.

## Project story update

- Dedicated story pages for all six projects; product context, personal contributions, practical value, and source references.
- Two new desktop/mobile story tests passed: search, card navigation, refresh, all six detail pages, related-project navigation, unknown slugs, and mobile overflow.
- Existing desktop/mobile portfolio navigation and appearance checks also passed during this update.
- Search now treats hyphens as spaces, so a query such as `meal rate` finds the corresponding engineering work.
- Frontend production build passed, and desktop/mobile story previews were visually inspected.

## Design and blog update

- Backend suite: **17 passed**, including empty blog, private drafts, published list/detail, and rejecting public writes.
- Desktop/mobile browser suite: **12 passed** with `--grep-invert 'submits to Django'`. Contact success/persistence was unchanged and covered by the backend suite and earlier integration run.
- Verified Google Drive resume links, theme preference persistence, system theme changes, reduced-motion loading, project search/reset, filters, contribution disclosures, blog empty state, article layout with isolated browser fixtures, and service-error/retry states.
- Production frontend build and Django checks passed; migrations applied with no pending changes.
- Inspected light/dark portfolio and blog previews plus the mobile portfolio layout. Confirmed the live database has **zero blog posts**; test articles exist only in isolated tests.
- The Drive URL is linked as supplied; external document contents and sharing permissions were not inspected.

The section below records the initial implementation checks before this update. The active CV button now points to Google Drive and the earlier demo notes have been removed.

## Initial implementation

Verified locally on December 6, 2026, with Python 3.13.17, Django 5.2.20, portable Node.js 22.23.5, Vite 8.4.1, and Playwright using installed Chrome.

| Check | Result |
| --- | --- |
| Django system checks | Pass, no issues |
| Django migrations | Applied; no missing model migrations |
| Backend test suite | 13 passed |
| Frontend production build | Pass |
| `python dev.py --setup` | Pass: dependencies, migrations, and build |
| Vite desktop/mobile browser suite | 7 passed; 1 duplicate real submission intentionally skipped |
| Django built-site desktop/mobile browser suite | 6 passed |
| npm dependency audit after updates | 0 vulnerabilities |
| CV | Generated one-page PDF; browser download and PDF signature verified |
| Desktop/mobile appearance | Screenshots inspected at 1440px and 390px widths |

Backend coverage includes saved contact messages, SMTP notification success/failure with mocks, input validation, malformed/oversized JSON, CSRF checks, trusted and untrusted origins, throttling, admin authentication, health, and frontend routing.

Browser checks exercise project categories, page navigation and refresh, engineering notes, unknown routes, mobile menu state, image loading, horizontal overflow, CV download, contact API errors, unavailable backend handling, and a real CSRF-protected submission through Vite to Django. The saved record was confirmed in SQLite, then the automated test messages were removed.

The final browser commands used `PW_BROWSER_CHANNEL=chrome`. Built-site checks set `TEST_BASE_URL=http://127.0.0.1:8000` and excluded the duplicate real contact submission to preserve the submission rate limit. The default test configuration uses Playwright Chromium when no browser channel is specified.

Real SMTP delivery and public deployment were not exercised. The contact inbox works locally without SMTP. Organization access and content attribution limits are documented in [CONTENT_SOURCES.md](CONTENT_SOURCES.md).
