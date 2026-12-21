import { setupServer } from 'msw/node';
import { handlers } from './handlers.ts';

// Mocks in Node (Vitest) — the same handlers as in the browser.
export const server = setupServer(...handlers);
