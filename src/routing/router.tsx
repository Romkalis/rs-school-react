import { createBrowserRouter } from 'react-router';
import { characterLoader, charactersLoader } from './loaders.ts';
import RootLayout from '../layouts/RootLayout';
import CharactersPage from '../components/CharactersPage';
import CharacterStats from '../components/CharacterStats';
import About from '../components/About';
import PageNotFound from '../components/PageNotFound';

export const routes = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        element: <CharactersPage />,
        loader: charactersLoader,
        children: [
          { index: true, element: <h2>Select a Character</h2> },
          {
            path: 'character/:id',
            loader: characterLoader,
            element: <CharacterStats />,
          },
        ],
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: '*',
        element: <PageNotFound />,
      },
    ],
  },
];
export const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL });
