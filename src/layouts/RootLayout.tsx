import Footer from '../components/Footer';
import { Outlet } from 'react-router';
import Header from '../components/Header';
import s from './RootLayout.module.css';

export default function RootLayout() {
  return (
    <>
      <Header />
      <main className={s.main}>
        <h1 className={s.title}>Character catalog</h1>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
