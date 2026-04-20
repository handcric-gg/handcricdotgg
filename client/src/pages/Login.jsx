import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore.js';
import api from '../services/api.js';
import Spinner from '../components/Spinner.jsx';

const GOOGLE_AUTH_URL = '/auth/google';
const IS_DEV = import.meta.env.DEV;

/**
 * /login
 * Public page. Redirects authenticated users to /dashboard.
 */
export default function LoginPage() {
  const { isAuthenticated, isLoading, setUser } = useAuthStore();
  const navigate = useNavigate();
  const [devLoading, setDevLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true });
  }, [isAuthenticated, navigate]);

  const handleDevLogin = async () => {
    setDevLoading(true);
    setError('');
    try {
      const { data } = await api.post('/auth/dev-login');
      setUser(data.user);
      navigate('/dashboard', { replace: true });
    } catch (e) {
      setError(e.response?.data?.error || 'Dev login failed');
    } finally {
      setDevLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-surface-950">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[500px] w-[500px] rounded-full bg-brand-600/10 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-sm animate-slide-up px-4">
        {/* Brand */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight">
            <span className="text-brand-400">HandCric</span>
            <span className="text-white">.gg</span>
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            IPL Auction · Hand Cricket · Real-time Multiplayer
          </p>
        </div>

        {/* Card */}
        <div className="card space-y-4">
          <div className="text-center">
            <h2 className="text-lg font-semibold text-white">Welcome back</h2>
            <p className="mt-1 text-sm text-gray-400">Sign in to start or join a game</p>
          </div>

          {/* Google OAuth */}
          <a href={GOOGLE_AUTH_URL} className="btn-primary w-full py-3 text-base">
            <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </a>

          {/* Dev-only admin bypass */}
          {IS_DEV && (
            <>
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-surface-600" />
                <span className="text-xs text-gray-500">dev only</span>
                <div className="h-px flex-1 bg-surface-600" />
              </div>

              <button
                onClick={handleDevLogin}
                disabled={devLoading}
                className="w-full rounded-lg border border-dashed border-yellow-500/40 bg-yellow-500/5
                           py-2.5 text-sm font-semibold text-yellow-400 transition-colors
                           hover:bg-yellow-500/10 disabled:opacity-50"
              >
                {devLoading ? <Spinner size="sm" /> : '⚡ Login as Admin (dev)'}
              </button>
            </>
          )}

          {error && (
            <p className="rounded-lg bg-red-500/10 px-3 py-2 text-center text-xs text-red-400 border border-red-500/20">
              {error}
            </p>
          )}

          <p className="text-center text-xs text-gray-500">
            By signing in you agree to our{' '}
            <span className="text-brand-400 cursor-pointer hover:underline">Terms</span> &amp;{' '}
            <span className="text-brand-400 cursor-pointer hover:underline">Privacy Policy</span>
          </p>
        </div>

        {isLoading && (
          <p className="mt-4 text-center text-xs text-gray-500 animate-pulse">
            Checking session…
          </p>
        )}
      </div>
    </div>
  );
}
