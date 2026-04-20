import { Server } from 'socket.io';

let io;

/**
 * Initializes the Socket.IO server and attaches it to the HTTP server.
 * All socket event namespaces/handlers will be registered here
 * in subsequent phases (auction, match).
 */
export const initializeSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      credentials: true,
    },
    pingTimeout: 60000,
    pingInterval: 25000,
  });

  io.on('connection', (socket) => {
    console.log(`[Socket] Client connected    | id=${socket.id}`);

    // ─── Placeholder: auction namespace events go here ───
    // ─── Placeholder: match namespace events go here   ───

    socket.on('disconnect', (reason) => {
      console.log(`[Socket] Client disconnected | id=${socket.id} | reason=${reason}`);
    });

    socket.on('error', (err) => {
      console.error(`[Socket] Error | id=${socket.id}`, err);
    });
  });

  console.log('[Socket] Socket.IO initialized');
  return io;
};

/**
 * Returns the initialized io instance.
 * Useful for emitting events from controllers/services.
 */
export const getIO = () => {
  if (!io) throw new Error('Socket.IO has not been initialized');
  return io;
};
