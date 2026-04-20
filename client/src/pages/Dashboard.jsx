import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore.js';
import { useRoomStore } from '../store/roomStore.js';
import Spinner from '../components/Spinner.jsx';

/**
 * /dashboard
 * Main lobby: create a new room or join an existing one.
 */
export default function DashboardPage() {
  const { user } = useAuthStore();
  const { createRoom, joinRoom, isLoading, error } = useRoomStore();
  const navigate = useNavigate();

  const [joinCode, setJoinCode] = useState('');
  const [activeTab, setActiveTab] = useState('create'); // 'create' | 'join'
  const [localError, setLocalError] = useState('');

  const handleCreate = async () => {
    setLocalError('');
    try {
      const room = await createRoom();
      navigate(`/room/${room.id}`);
    } catch {
      setLocalError(error || 'Could not create room');
    }
  };

  const handleJoin = async (e) => {
    e.preventDefault();
    setLocalError('');
    if (joinCode.trim().length !== 6) {
      setLocalError('Room code must be 6 characters');
      return;
    }
    try {
      const room = await joinRoom(joinCode.trim());
      navigate(`/room/${room.id}`);
    } catch {
      setLocalError(error || 'Could not join room');
    }
  };

  const displayError = localError || error;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      {/* Greeting */}
      <div className="mb-10">
        <p className="text-sm text-gray-400">Welcome back,</p>
        <h1 className="mt-1 text-3xl font-extrabold text-white">
          {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="mt-2 text-gray-400">Ready to auction and bat?</p>
      </div>

      {/* Tab switcher */}
      <div className="mb-6 flex gap-1 rounded-xl bg-surface-800 p-1">
        {['create', 'join'].map((tab) => (
          <button
            key={tab}
            onClick={() => { setActiveTab(tab); setLocalError(''); }}
            className={`flex-1 rounded-lg py-2 text-sm font-semibold capitalize transition-colors ${
              activeTab === tab
                ? 'bg-brand-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab} Room
          </button>
        ))}
      </div>

      {/* Panel */}
      <div className="card space-y-5">
        {activeTab === 'create' ? (
          <>
            <div>
              <h2 className="text-lg font-semibold">Create a New Room</h2>
              <p className="mt-1 text-sm text-gray-400">
                You'll be the host. Share the 6-char code with friends.
              </p>
            </div>
            <button
              onClick={handleCreate}
              disabled={isLoading}
              className="btn-primary w-full py-3"
            >
              {isLoading ? <Spinner size="sm" /> : '+ Create Room'}
            </button>
          </>
        ) : (
          <>
            <div>
              <h2 className="text-lg font-semibold">Join a Room</h2>
              <p className="mt-1 text-sm text-gray-400">Enter the 6-character room code.</p>
            </div>
            <form onSubmit={handleJoin} className="space-y-4">
              <input
                type="text"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                maxLength={6}
                placeholder="e.g. AB12CD"
                className="input text-center text-xl font-bold uppercase tracking-[0.4em]"
              />
              <button
                type="submit"
                disabled={isLoading || joinCode.length !== 6}
                className="btn-primary w-full py-3"
              >
                {isLoading ? <Spinner size="sm" /> : 'Join Room'}
              </button>
            </form>
          </>
        )}

        {displayError && (
          <p className="rounded-lg bg-red-500/10 px-4 py-2.5 text-sm text-red-400 border border-red-500/20">
            {displayError}
          </p>
        )}
      </div>
    </div>
  );
}
