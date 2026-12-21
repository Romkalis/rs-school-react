import { NavLink } from 'react-router';
import s from './Header.module.css';

export default function Header() {
  return (
    <header className={s.header}>
      <nav className={s.nav}>
        <ul className={s.list}>
          <li>
            <NavLink className={s.link} to="/">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink className={s.link} to="/about">
              About
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
