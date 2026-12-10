import { io } from "socket.io-client";

const API_URL = import.meta.env.VITE_API_URL;

export const createChatSocket = () => {
  return io(API_URL, {
    withCredentials: true,
    autoConnect: false,
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
  });
};
