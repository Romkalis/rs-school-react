/// <reference types="vite/client" />

interface ImportMetaEnv {
  // 'true' turns on MSW mocks in the dev server (see the dev:mock script).
  readonly VITE_MOCKS?: string;
}
