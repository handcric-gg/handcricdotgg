import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRoomStore } from '../store/roomStore.js';
import { useAuthStore } from '../store/authStore.js';
import Spinner from '../components/Spinner.jsx';

/**
 * /room/:id
 * Room lobby: shows players, room code, and ready state.
 * Auction/match UI will be layered in here in future phases.
 */
export default function RoomPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { room, players, isLoading, clearRoom } = useRoomStore();

  // Guard: if store is empty (e.g. hard refresh), redirect to dashboard
  useEffect(() => {
    if (!isLoading && !room) {
      navigate('/dashboard', { replace: true });
    }
  }, [room, isLoading, navigate]);

  const handleLeave = () => {
    clearRoom();
    navigate('/dashboard');
  };

  if (isLoading || !room) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const isHost = room.hostId === user?.id;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-400">Room Code</p>
          <h1 className="mt-1 font-mono text-4xl font-extrabold tracking-widest text-brand-400">
            {room.code}
          </h1>
          <p className="mt-1 text-xs text-gray-500">Share this code to invite players</p>
        </div>
        <div className="flex items-center gap-3">
          {isHost && (
            <span className="rounded-full bg-brand-600/20 px-3 py-1 text-xs font-semibold text-brand-300 ring-1 ring-brand-600/40">
              Host
            </span>
          )}
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
              room.status === 'WAITING'
                ? 'bg-yellow-500/10 text-yellow-300 ring-yellow-500/30'
                : 'bg-green-500/10 text-green-300 ring-green-500/30'
            }`}
          >
            {room.status}
          </span>
        </div>
      </div>

      {/* Players list */}
      <div className="card">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-400">
          Players ({players.length})
        </h2>
        <ul className="space-y-3">
          {players.map((rp) => (
            <li key={rp.id} className="flex items-center gap-3">
              <img
                src={
                  rp.user?.avatar ||
                  `https://api.dicebear.com/8.x/initials/svg?seed=${rp.user?.name}`
                }
                alt={rp.user?.name}
                className="h-9 w-9 rounded-full border border-surface-600 object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-medium text-white">
                  {rp.user?.name}
                  {rp.userId === room.hostId && (
                    <span className="ml-2 text-xs text-brand-400">(host)</span>
                  )}
                </p>
              </div>
              <span
                className={`h-2 w-2 rounded-full ${
                  rp.isReady ? 'bg-green-400' : 'bg-gray-600'
                }`}
              />
            </li>
          ))}
        </ul>
      </div>

      {/* Actions placeholder */}
      <div className="mt-6 space-y-3">
        {isHost && (
          <button
            disabled
            className="btn-primary w-full py-3 opacity-40 cursor-not-allowed"
            title="Auction starts once all players are ready"
          >
            Start Auction (coming soon)
          </button>
        )}
        <button onClick={handleLeave} className="btn-ghost w-full py-3">
          Leave Room
        </button>
      </div>
    </div>
  );
}
