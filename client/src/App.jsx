import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';

import MainLayout from './layouts/MainLayout.jsx';
import LoginPage from './pages/Login.jsx';
import DashboardPage from './pages/Dashboard.jsx';
import RoomPage from './pages/Room.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import { useAuthStore } from './store/authStore.js';
import { connectSocket, disconnectSocket } from './sockets/socket.js';

export default function App() {
  const { fetchMe, user } = useAuthStore();

  // On mount: attempt to restore session & connect socket
  useEffect(() => {
    fetchMe();
    connectSocket();
    return () => disconnectSocket();
  }, [fetchMe]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/room/:id" element={<RoomPage />} />
          </Route>
        </Route>

        {/* Fallback redirect */}
        <Route path="*" element={<Navigate to={user ? '/dashboard' : '/login'} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
