import type { ApiCharacter, ApiCharacterList } from '../types/api.types';
import { API_BASE } from './apiData';

export interface CharactersQuery {
  page: number;
  search?: string;
}

export interface CharactersPage {
  pages: number;
  characters: ApiCharacter[];
}

// singnal is not bessential, because in tests we dont need it
export async function getCharacters(
  query: CharactersQuery,
  signal?: AbortSignal,
): Promise<CharactersPage> {
  const params = new URLSearchParams({ page: query.page.toString() });
  if (query.search) {
    params.set('name', query.search);
  }

  const response = await fetch(`${API_BASE}/character?${params}`, { signal });

  // This API answers 404 when nothing is found — for us it's an empty result, not an error
  if (response.status === 404) {
    return { pages: 0, characters: [] };
  }
  if (!response.ok) {
    throw new Error(`${response.status} Server is unavailable now, please, try again later`);
  }

  const characterList: ApiCharacterList = await response.json();
  return {
    pages: characterList.info.pages,
    characters: characterList.results,
  };
}

export async function getCharacter(id: number, signal?: AbortSignal): Promise<ApiCharacter> {
  const response = await fetch(`${API_BASE}/character/${id}`, { signal });

  if (response.status === 404) {
    throw new Error("404 - We can't find this character");
  }

  if (!response.ok) {
    throw new Error(
      `${response.status} Unfortunetelly, something wrong, you can try again now or later`,
    );
  }

  const character: ApiCharacter = await response.json();

  return character;
}
