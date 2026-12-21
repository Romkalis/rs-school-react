import { API_BASE } from '../api/apiData';
import type { ApiCharacter, CharacterStatus } from '../types/api.types';

export const MOCK_PAGE_SIZE = 3;

const avatar = (initials: string, color: string): string =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="${color}"/><text x="50%" y="55%" font-size="110" font-family="sans-serif" fill="#fff" text-anchor="middle" dominant-baseline="middle">${initials}</text></svg>`,
  )}`;

const earth = { name: 'Earth (C-137)', url: `${API_BASE}/location/1` };

const makeCharacter = (
  id: number,
  name: string,
  status: CharacterStatus,
  species: string,
  color: string,
): ApiCharacter => ({
  id,
  name,
  status,
  species,
  type: '',
  gender: 'unknown',
  origin: earth,
  location: earth,
  image: avatar(
    name
      .split(' ')
      .map((word) => word[0])
      .join(''),
    color,
  ),
  episode: [`${API_BASE}/episode/1`],
  url: `${API_BASE}/character/${id}`,
  created: '2017-11-04T18:48:46.250Z',
});

export const mockCharacters: ApiCharacter[] = [
  makeCharacter(1, 'Rick Sanchez', 'Alive', 'Human', '#2f855a'),
  makeCharacter(2, 'Morty Smith', 'Alive', 'Human', '#d69e2e'),
  makeCharacter(3, 'Summer Smith', 'Alive', 'Human', '#d53f8c'),
  makeCharacter(4, 'Beth Smith', 'Alive', 'Human', '#805ad5'),
  makeCharacter(5, 'Jerry Smith', 'unknown', 'Human', '#718096'),
  makeCharacter(6, 'Birdperson', 'Dead', 'Bird-Person', '#c05621'),
  makeCharacter(7, 'Mr. Meeseeks', 'Alive', 'Humanoid', '#3182ce'),
];
export { API_BASE };
