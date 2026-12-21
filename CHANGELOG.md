# Decision log — Character Catalog (Task 2)

## 2026-12-18

- **Router:** React Router, data mode. Alts: declarative mode, TanStack Router. I decided to use Data mode because we have to use our query address string, so, it's my best choice, though we have one true source, and data fetching will start in data mode by router/
- **Mock data for test:** I decided to use MSW lib, because i will do that task mostly offline, and i want to use mock data and for markup, for test, for everything. (I thioght abot json-server & vi.mock, but it should be in it's personal server, and it's harder, also, it chanded API address. vi.mock works only in tests, but i want to use mocks for tests and for app too)

## 2026-12-19

- **added MSW** (Mock Service Worker lib\server), and setup for service, in tests.
- **added mock data** (generated with AI), with characters, avatars, types.
- **added API typing** for mack data and real API.
- **added cross**: mock data for tests (using mock data always), real data for app(with postfix :mock - width mock data, without - data from server ).

## 2026-12-19

- **URL schema:** I chose to store page & search in query, because the same data is saved in one place (character - it's a resource, we need its details in Outlet, so it's in the path). On the other hand, page and search are filtering options. If I decided to use search data in query and pages in path, I'd have to change both when we try to find something. Alts: page in path + search in query; everything in query (?details=5) - no nested route for Outlet.
- **fetch character functions added** I decedied not divide errors at the moment through custmos ErrorsClass, i chose use a status code in start of the error message, and i can use it to catch 400 or 500 errors.

## 2026-12-21

- **Data router** - added data router with nested paths: characters list should be visible in the main page, plans: when we click any character - we initialize downloading chars data, after that - shownign in the right aside menu. If something went wrong - error will be shown.
- **Base Component** - i wrote all initial base components: Header, Footer, main, CharactersPage & CharactersStats
- **CSS Modules** - decided to choose modules system instead of based css or styled components - because it's give more art space, and has a great isolation.

## 2026-12-21 — Cartoon hero cards

- **Did:** Planned a playful Rick and Morty-inspired card treatment for the character list.
- **Style hero cards** Style the hero cards in a cartoon style (with AI generation)
