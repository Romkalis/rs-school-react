import { Outlet, useLoaderData } from 'react-router';
import s from './CharactersPage.module.css';
import type { charactersLoader } from '../routing/loaders';
import HeroCard from './HeroCard';

export default function CharactersPage() {
  const { characters, pages } = useLoaderData<typeof charactersLoader>();

  console.log(characters, pages);
  return (
    <>
      <section className={s.grid}>
        <div className={s.listColumn}>
          <h2 className={s.title}>Characters List</h2>
          <ul className={s.list}>
            {characters.map((character) => (
              <li key={character.id}>
                <HeroCard hero={character} />
              </li>
            ))}
          </ul>
        </div>
        <aside className={s.aside}>
          <Outlet />
        </aside>
      </section>
      {/* <ul>
        {
          pages.map((page) => <li className='pagination' key={page}></li>)
        }
      </ul> */}
    </>
  );
}
