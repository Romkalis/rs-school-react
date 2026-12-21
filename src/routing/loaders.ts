import type { LoaderFunctionArgs } from 'react-router';
import { getCharacter, getCharacters } from '../api/characters.ts';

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

export async function characterLoader({ params, request }: LoaderFunctionArgs) {
  const id = Number(params.id);

  // CHECKING - /character/abc, /character/-1, /character/2.5 can't exist
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("404 - We can't find this character");
  }

  return getCharacter(id, request.signal);
}
