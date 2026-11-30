import { io, type Socket } from "socket.io-client";
import { getAccessToken } from "./api";

const BASE_URL = "https://167-99-4-8.nip.io";

let _socket: Socket | null = null;

// Returns the shared socket, creating it on first call.
// Auth token is fetched (and refreshed) automatically by socket.io on every
// connection attempt, so reconnects after a token expiry just work.
export function getSocket(): Socket {
  if (_socket) return _socket;

  _socket = io(BASE_URL, {
    auth: (cb: (obj: object) => void) => {
      getAccessToken()
        .then((token) => cb({ token }))
        .catch(() => cb({}));
    },
    transports: ["polling", "websocket"],
    reconnection: true,
    reconnectionDelay: 2000,
    reconnectionAttempts: Infinity,
  });

  _socket.on("connect", () => console.log("[socket] connected:", _socket?.id));
  _socket.on("disconnect", (reason) => console.log("[socket] disconnected:", reason));
  _socket.on("connect_error", (err) => console.warn("[socket] error:", err.message));

  return _socket;
}
