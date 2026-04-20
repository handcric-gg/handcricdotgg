import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';

/**
 * Main app shell: Navbar + page content with scroll area.
 */
export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-950">
      <Navbar />
      <main className="flex-1 animate-fade-in">
        <Outlet />
      </main>
    </div>
  );
}
