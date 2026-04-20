import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore.js';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-surface-700 bg-surface-900/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-2">
          <span className="text-xl font-extrabold tracking-tight text-brand-400">
            HandCric<span className="text-white">.gg</span>
          </span>
        </Link>

        {/* User area */}
        {user && (
          <div className="flex items-center gap-3">
            <img
              src={user.avatar || `https://api.dicebear.com/8.x/initials/svg?seed=${user.name}`}
              alt={user.name}
              className="h-8 w-8 rounded-full border border-surface-600 object-cover"
            />
            <span className="hidden text-sm font-medium text-gray-300 sm:block">{user.name}</span>
            <button
              onClick={handleLogout}
              className="btn-ghost text-xs px-3 py-1.5"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
