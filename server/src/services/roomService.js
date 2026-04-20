import { customAlphabet } from 'nanoid';
import prisma from '../config/db.js';

// 6-character alphanumeric room code (uppercase)
const generateCode = customAlphabet('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', 6);

/**
 * Creates a new room with a unique join code.
 * The creating user is automatically added as a RoomPlayer.
 */
export const createRoom = async (userId) => {
  let code;
  let isUnique = false;

  // Ensure code uniqueness (collision is extremely rare but handled)
  while (!isUnique) {
    code = generateCode();
    const existing = await prisma.room.findUnique({ where: { code } });
    if (!existing) isUnique = true;
  }

  const room = await prisma.room.create({
    data: {
      code,
      hostId: userId,
      players: {
        create: { userId, isReady: false },
      },
    },
    include: {
      players: { include: { user: true } },
      host: true,
    },
  });

  return room;
};

/**
 * Joins an existing room by code.
 * Throws if room not found, already started, or user already in room.
 */
export const joinRoom = async (userId, code) => {
  const room = await prisma.room.findUnique({
    where: { code: code.toUpperCase() },
    include: { players: true },
  });

  if (!room) throw Object.assign(new Error('Room not found'), { statusCode: 404 });
  if (room.status !== 'WAITING') {
    throw Object.assign(new Error('Room is no longer accepting players'), { statusCode: 400 });
  }

  const alreadyJoined = room.players.some((p) => p.userId === userId);
  if (alreadyJoined) {
    throw Object.assign(new Error('Already in this room'), { statusCode: 409 });
  }

  await prisma.roomPlayer.create({ data: { userId, roomId: room.id } });

  return prisma.room.findUnique({
    where: { id: room.id },
    include: {
      players: { include: { user: true } },
      host: true,
    },
  });
};
