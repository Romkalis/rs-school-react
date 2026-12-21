import type { LoaderFunctionArgs } from 'react-router';
import { getCharacters } from '../api/characters.ts';

function parsePage(rawString: string | null): number {
  const page = Number(rawString);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

export async function charactersLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const page = parsePage(url.searchParams.get('page'));
  const search = url.searchParams.get('search') ?? '';

  return getCharacters({ page, search }, request.signal);
}
