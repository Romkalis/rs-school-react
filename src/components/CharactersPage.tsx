import { Outlet } from 'react-router';
import s from './CharactersPage.module.css';

export default function CharactersPage() {
  return (
    <>
      <section className={s.grid}>
        <section>CharactersPage</section>
        <aside>
          <Outlet />
        </aside>
      </section>
    </>
  );
}
