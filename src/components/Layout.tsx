import Navbar from './Navbar';
import Background from './Background';
import CursorGlow from './CursorGlow';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <>
      <Background />
      <CursorGlow />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Outlet />
      </main>
    </>
  );
}
