import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authApi } from '../services/endpoints.js';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      isAuthenticated: false,

      // Attempt to restore session from the HTTP-only cookie
      fetchMe: async () => {
        set({ isLoading: true });
        try {
          const { data } = await authApi.me();
          set({ user: data.user, isAuthenticated: true });
        } catch {
          set({ user: null, isAuthenticated: false });
        } finally {
          set({ isLoading: false });
        }
      },

      logout: async () => {
        try {
          await authApi.logout();
        } finally {
          set({ user: null, isAuthenticated: false });
        }
      },

      // Called after successful OAuth redirect (user object passed via query/context if needed)
      setUser: (user) => set({ user, isAuthenticated: !!user }),
    }),
    {
      name: 'auth-storage',
      // Only persist non-sensitive fields (JWT stays in the HTTP-only cookie)
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);
