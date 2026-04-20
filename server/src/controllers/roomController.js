import { createRoom, joinRoom } from '../services/roomService.js';

/**
 * POST /rooms/create
 * Creates a new room. Authenticated user becomes the host.
 */
export const handleCreateRoom = async (req, res) => {
  const room = await createRoom(req.user.id);
  res.status(201).json({ room });
};

/**
 * POST /rooms/join
 * Joins an existing room by 6-char code.
 */
export const handleJoinRoom = async (req, res) => {
  const { code } = req.body;
  const room = await joinRoom(req.user.id, code);
  res.json({ room });
};
