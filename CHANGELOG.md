# Decision log — Character Catalog (Task 2)

## 2026-12-18

- **Router:** React Router, data mode. Alts: declarative mode, TanStack Router. I decided to use Data mode because we have to use our query address string, so, it's my best choice, though we have one true source, and data fetching will start in data mode by router/
- **Mock data for test:** I decided to use MSW lib, because i will do that task mostly offline, and i want to use mock data and for markup, for test, for everything. (I thioght abot json-server & vi.mock, but it should be in it's personal server, and it's harder, also, it chanded API address. vi.mock works only in tests, but i want to use mocks for tests and for app too)
