import { delay, http, HttpResponse, type DefaultBodyType, type PathParams } from 'msw';
import { API_BASE, MOCK_PAGE_SIZE, mockCharacters } from './data.ts';
import type { ApiCharacter, ApiCharacterList, ApiError } from '../types/api.types';

export const MOCK_ERROR_SEARCH = 'error';

const buildPageUrl = (page: number, query: URLSearchParams): string => {
  const params = new URLSearchParams(query);
  params.set('page', String(page));
  return `${API_BASE}/character?${params.toString()}`;
};

export const handlers = [
  // List + search: GET /character?page=2&name=rick&status=alive
  http.get<PathParams, DefaultBodyType, ApiCharacterList | ApiError>(
    `${API_BASE}/character`,
    async ({ request }) => {
      // delay() is ~realistic in the browser (to see loading states) and 0 in Node (tests stay fast).
      await delay();

      const url = new URL(request.url);
      const name = url.searchParams.get('name')?.toLowerCase() ?? '';
      const status = url.searchParams.get('status')?.toLowerCase() ?? '';

      if (name === MOCK_ERROR_SEARCH) {
        return HttpResponse.json<ApiError>({ error: 'Internal server error' }, { status: 500 });
      }

      const filtered = mockCharacters.filter(
        (character) =>
          character.name.toLowerCase().includes(name) &&
          (status === '' || character.status.toLowerCase() === status),
      );

      // Like the real API: a non-numeric page falls back to page 1.
      const parsedPage = Number(url.searchParams.get('page') ?? '1');
      const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
      const pages = Math.ceil(filtered.length / MOCK_PAGE_SIZE);

      // Like the real API: nothing found or page out of range -> 404.
      if (filtered.length === 0 || page > pages) {
        return HttpResponse.json<ApiError>({ error: 'There is nothing here' }, { status: 404 });
      }

      const start = (page - 1) * MOCK_PAGE_SIZE;
      const query = new URLSearchParams(url.searchParams);
      query.delete('page');

      return HttpResponse.json<ApiCharacterList>({
        info: {
          count: filtered.length,
          pages,
          next: page < pages ? buildPageUrl(page + 1, query) : null,
          prev: page > 1 ? buildPageUrl(page - 1, query) : null,
        },
        results: filtered.slice(start, start + MOCK_PAGE_SIZE),
      });
    },
  ),

  http.get<{ id: string }, DefaultBodyType, ApiCharacter | ApiError>(
    `${API_BASE}/character/:id`,
    async ({ params }) => {
      await delay();

      const character = mockCharacters.find((item) => String(item.id) === params.id);
      if (!character) {
        return HttpResponse.json<ApiError>({ error: 'Character not found' }, { status: 404 });
      }
      return HttpResponse.json<ApiCharacter>(character);
    },
  ),
];
