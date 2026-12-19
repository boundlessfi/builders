Evidence for #501, #447, and #491.

- `builders-desktop.png`: production build at 1440 × 1000; the desktop sidebar remains unchanged.
- `filters-mobile.png`, `filters-mobile-loading.png`, `filters-mobile-empty.png`: production build at 320 × 740; results, loading, and zero-result states.
- `social-desktop.png`, `social-mobile.png`: footer social card at desktop (1440px) and mobile (390px) viewport widths.
- `headers.txt`: complete `curl -I` output from the final production build on `/`, `/about`, and `/builders`.

The directory screenshots use a local fixture API with fictional builders. Browser checks exercised plural and singular counts, zero results, pending navigation, failed requests, closing the sheet in every state, and Reset. All action labels fit at 320px. The fixture API and browser scripts were temporary verification tools; the application has no mock-data changes.

Browser accessibility checks confirmed “X (formerly Twitter)” on desktop and mobile, with unchanged names and destinations for Discord, LinkedIn, and Telegram. The visible desktop text remains “(formerly Twitter)” beside the X glyph to avoid repeating the platform name.

Lint, TypeScript, all 14 existing tests, the production build, and SEO checks passed. Final production verification uses the staging API URL from `.env.example`. Images and fonts loaded and reveal animations rendered; live API/console acceptance remains limited by staging API and `/projects` redirect CORS errors on localhost, also reproduced with the new security headers stripped from browser responses.
