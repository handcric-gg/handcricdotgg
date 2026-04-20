import { create } from 'zustand';
import { roomApi } from '../services/endpoints.js';

export const useRoomStore = create((set) => ({
  room: null,
  players: [],
  isLoading: false,
  error: null,

  createRoom: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await roomApi.create();
      set({ room: data.room, players: data.room.players ?? [] });
      return data.room;
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to create room';
      set({ error: message });
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  joinRoom: async (code) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await roomApi.join(code);
      set({ room: data.room, players: data.room.players ?? [] });
      return data.room;
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to join room';
      set({ error: message });
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  // Called by Socket.IO events (Phase 2) to sync player list
  setPlayers: (players) => set({ players }),

  clearRoom: () => set({ room: null, players: [], error: null }),
}));
