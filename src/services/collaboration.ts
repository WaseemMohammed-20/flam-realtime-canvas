import { io, Socket } from "socket.io-client";
import { useCanvasStore } from "../store/canvasStore";
import type { Shape } from "../types/canvas";

interface PresenceUser {
  id: string;
  name: string;
  color: string;
}

interface CanvasUpdatePayload {
  shapes: Shape[];
  selectedShapeId: string | null;
  deletedShapeIds?: string[];
  version?: number;
}

let socket: Socket | null = null;
let lastBroadcastVersion = 0;

const getStore = () => useCanvasStore.getState();

const getSocketUrl = () => {
  return import.meta.env.VITE_SOCKET_URL || "http://localhost:3001";
};

export const connectCollaboration = (roomId: string, userName: string) => {
  if (socket?.connected) {
    socket.emit("leave-room", { roomId: getStore().collaboration.roomId });
    socket.disconnect();
  }

  const state = getStore();
  const nextUserId = state.collaboration.userId;

  socket = io(getSocketUrl(), {
    transports: ["websocket"],
    reconnection: true,
  });

  socket.on("connect", () => {
    useCanvasStore.setState((current) => ({
      collaboration: {
        ...current.collaboration,
        isConnecting: false,
        isConnected: true,
        roomId,
      },
    }));

    socket?.emit("join-room", { roomId, userId: nextUserId, userName });
  });

  socket.on("disconnect", () => {
    useCanvasStore.setState((current) => ({
      collaboration: {
        ...current.collaboration,
        isConnected: false,
        isConnecting: false,
      },
    }));
  });

  socket.on("presence", (users: PresenceUser[]) => {
    useCanvasStore.setState((current) => ({
      collaboration: {
        ...current.collaboration,
        remoteUsers: users.filter((user) => user.id !== nextUserId),
      },
    }));
  });

  socket.on("cursor", ({ userId, cursor }) => {
    useCanvasStore.getState().setRemoteCursor(userId, cursor);
  });

  socket.on("canvas-update", (payload: CanvasUpdatePayload) => {
    useCanvasStore.getState().applyRemoteCanvasState(payload);
  });
};

export const disconnectCollaboration = () => {
  if (!socket) return;
  socket.disconnect();
  socket = null;
};

export const broadcastCanvasState = (roomId: string, payload: CanvasUpdatePayload) => {
  if (!socket?.connected) return;
  const version = payload.version ?? ++lastBroadcastVersion;
  const nextPayload = { ...payload, version };
  lastBroadcastVersion = version;
  socket.emit("canvas-update", { roomId, payload: nextPayload });
};

export const sendCursor = (roomId: string, cursor: { x: number; y: number }) => {
  if (!socket?.connected) return;
  socket.emit("cursor", { roomId, userId: getStore().collaboration.userId, cursor });
};

export const syncRemoteState = (roomId: string, payload: CanvasUpdatePayload) => {
  if (!socket?.connected) return;
  socket.emit("canvas-update", { roomId, payload });
};
