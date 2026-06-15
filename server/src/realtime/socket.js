import { Server } from 'socket.io';
import { env } from '../config/env.js';

let io;

export function configureSocket(server) {
  io = new Server(server, {
    cors: {
      origin: env.CLIENT_ORIGIN,
      credentials: true
    }
  });

  io.on('connection', (socket) => {
    socket.emit('connected', { service: 'NxtBiz' });
  });

  return io;
}

export function emitEvent(eventName, payload) {
  if (io) {
    io.emit(eventName, payload);
  }
}
