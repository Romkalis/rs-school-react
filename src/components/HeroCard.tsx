import { Link } from 'react-router';
import type { ApiCharacter } from '../types/api.types';
import s from './HeroCard.module.css';

export default function HeroCard({ hero }: { hero: ApiCharacter }) {
  return (
    <article className={s.grid}>
      <img
        src={hero.image}
        alt={`${hero.name}, status: ${hero.status}`}
        className={`${s.ava} ${hero.status === 'Dead' ? s.dead : ''}`}
      />
      <div className={s.content}>
        <h3>{hero.name}</h3>

        <Link className={s.link} to={`character/${String(hero.id)}`}>
          More about hero
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
