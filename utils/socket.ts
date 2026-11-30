// Local stand-in for a realtime connection. There is no server: events are
// only delivered when something in the app calls `emit` on this socket.

type Handler = (payload: any) => void;

export type LocalSocket = {
  on(event: string, handler: Handler): void;
  off(event: string, handler: Handler): void;
  emit(event: string, payload: unknown): void;
};

let _socket: LocalSocket | null = null;

export function getSocket(): LocalSocket {
  if (_socket) return _socket;

  const handlers = new Map<string, Set<Handler>>();

  _socket = {
    on(event, handler) {
      if (!handlers.has(event)) handlers.set(event, new Set());
      handlers.get(event)!.add(handler);
    },
    off(event, handler) {
      handlers.get(event)?.delete(handler);
    },
    emit(event, payload) {
      handlers.get(event)?.forEach((h) => h(payload));
    },
  };

  return _socket;
}
