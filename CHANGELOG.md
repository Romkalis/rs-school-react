# Decision log — Character Catalog (Task 2)

## 2026-12-18 — Router choice

- **Did:** Verified the starter on branch `routing_Romkalis` (Node 24, pnpm install, Playwright Chromium; test/lint/format/e2e green). No feature code yet.
- **Options considered:** React Router declarative mode, React Router data mode, TanStack Router. Criteria: where data loading starts (component after render vs router before render), where API errors and 404 are handled, who parses/validates search params, available docs and ease of defending the choice. Reading: `docs/router.md` (Getting Started, data router links).
- **Decision & justification:** React Router, data mode — "we drive state from the query string as the single source of truth, and in data mode data fetching is started by the router" (student's words).
- **Concepts explained:** client-side routing vs state/MPA/hash routing; History API and SPA fallback (dev server vs static hosting, GitHub Pages `404.html`); URL as single source of truth; differences between declarative mode, data mode and TanStack Router.
- **TODO:** decide the URL schema for pagination/details/search; decide the network-mocking approach for tests; E2E scope & structure.
