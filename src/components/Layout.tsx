import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Background from './Background';
import CursorGlow from './CursorGlow';
import Footer from './Footer';
import Seo from './Seo';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Seo />
      <Background />
      <CursorGlow />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1, flex: 1 }}>
        <Outlet />
      </main>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Footer />
      </div>
    </div>
  );
}
