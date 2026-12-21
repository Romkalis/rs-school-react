import { useLoaderData } from 'react-router';
import type { characterLoader } from '../routing/loaders.ts';
import s from './CharacterStats.module.css';

export default function CharacterStats() {
  const hero = useLoaderData<typeof characterLoader>();

  return (
    <>
      <h2 className={s.title}>
        {hero.name} <br /> details
      </h2>

      <div className={s.meta}>
        <img
          src={hero.image}
          alt={`${hero.name}, status: ${hero.status}`}
          className={`${s.ava} ${hero.status === 'Dead' ? s.dead : ''}`}
        />
        <p>
          <span>Species</span>
          {hero.species}
        </p>
        <p className={s.status}>
          <span>Status </span>
          {hero.status}
        </p>
        <p>
          <span>Gender</span>
          {hero.gender}
        </p>
        <p>
          <span>Originally from: </span>
          {hero.origin.name}
        </p>
        <p className={s.location}>
          <span>Location: </span>
          {hero.location.name}
        </p>
      </div>
    </>
  );
}
