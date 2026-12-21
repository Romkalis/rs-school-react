export type CharacterStatus = 'Alive' | 'Dead' | 'unknown';

export interface ApiLocationRef {
  name: string;
  url: string;
}

export interface ApiCharacter {
  id: number;
  name: string;
  status: CharacterStatus;
  species: string;
  type: string;
  gender: 'Female' | 'Male' | 'Genderless' | 'unknown';
  origin: ApiLocationRef;
  location: ApiLocationRef;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export interface ApiPageInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface ApiCharacterList {
  info: ApiPageInfo;
  results: ApiCharacter[];
}

export interface ApiError {
  error: string;
}
