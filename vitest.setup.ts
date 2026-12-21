// Adds custom jest-dom matchers (toBeInTheDocument, toHaveTextContent, ...) to Vitest's expect.
import '@testing-library/jest-dom/vitest';
import { server } from './src/mocks/node.ts';

// MSW: every test runs with the mocked API; a request without a handler fails the test.
beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));
// Drop per-test overrides (server.use(...)) so tests don't affect each other.
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
