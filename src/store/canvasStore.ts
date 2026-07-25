import { create } from "zustand";
import type { Tool, Shape } from "../types/canvas";

interface CanvasSnapshot {
  shapes: Shape[];
  selectedShapeId: string | null;
}

interface CollaborationUser {
  id: string;
  name: string;
  color: string;
}

interface CollaborationState {
  roomId: string;
  userId: string;
  isConnected: boolean;
  isConnecting: boolean;
  syncInProgress: boolean;
  version: number;
  remoteUsers: CollaborationUser[];
  remoteCursors: Record<string, { x: number; y: number }>;
  error: string | null;
}

interface RemoteCanvasState {
  shapes: Shape[];
  selectedShapeId: string | null;
  deletedShapeIds?: string[];
  updatedAt?: number;
  version?: number;
}

interface CanvasState {
  activeTool: Tool;
  shapes: Shape[];
  selectedShapeId: string | null;
  selectedColor: string;
  selectedWidth: number;
  zoom: number;
  pan: { x: number; y: number };
  history: CanvasSnapshot[];
  future: CanvasSnapshot[];
  collaboration: CollaborationState;

  setActiveTool: (tool: Tool) => void;
  addShape: (shape: Shape) => void;
  setShapes: (shapes: Shape[]) => void;
  clearShapes: () => void;
  selectShape: (shapeId: string | null) => void;
  updateShape: (shapeId: string, updater: (shape: Shape) => Shape) => void;
  deleteShape: (shapeId: string) => void;
  undo: () => void;
  redo: () => void;
  setSelectedColor: (color: string) => void;
  setColorForSelectedShape: (color: string) => void;
  setSelectedWidth: (width: number) => void;
  setWidthForSelectedShape: (width: number) => void;
  setZoom: (zoom: number) => void;
  setPan: (pan: { x: number; y: number }) => void;
  adjustZoom: (delta: number, center?: { x: number; y: number }) => void;
  setCollaborationRoom: (roomId: string) => void;
  setCollaborationStatus: (status: Partial<CollaborationState>) => void;
  setCollaborationSyncing: (value: boolean) => void;
  setCollaborationPresence: (users: CollaborationUser[]) => void;
  setRemoteCursor: (userId: string, cursor: { x: number; y: number } | null) => void;
  applyRemoteCanvasState: (state: RemoteCanvasState) => void;
}

const cloneShape = (shape: Shape): Shape => {
  switch (shape.tool) {
    case "pencil":
      return {
        ...shape,
        points: shape.points.map((point) => ({ ...point })),
      };

    case "rectangle":
    case "line":
    case "arrow":
      return {
        ...shape,
        start: { ...shape.start },
        end: { ...shape.end },
      };

    case "circle":
      return {
        ...shape,
        center: { ...shape.center },
      };

    default:
      return shape;
  }
};

const createSnapshot = (state: CanvasState): CanvasSnapshot => ({
  shapes: state.shapes.map(cloneShape),
  selectedShapeId: state.selectedShapeId,
});

const createInitialCollaborationState = (): CollaborationState => ({
  roomId: "board-1",
  userId: `user-${Math.random().toString(36).slice(2, 8)}`,
  isConnected: false,
  isConnecting: false,
  syncInProgress: false,
  version: 0,
  remoteUsers: [],
  remoteCursors: {},
  error: null,
});

export const useCanvasStore = create<CanvasState>((set) => ({
  activeTool: "select",
  shapes: [],
  selectedShapeId: null,
  selectedColor: "#3b82f6",
  selectedWidth: 3,
  zoom: 1,
  pan: { x: 0, y: 0 },
  history: [],
  future: [],
  collaboration: createInitialCollaborationState(),

  setActiveTool: (tool) =>
    set({
      activeTool: tool,
    }),

  addShape: (shape) =>
    set((state) => ({
      history: [...state.history, createSnapshot(state)],
      future: [],
      shapes: [...state.shapes, cloneShape(shape)],
    })),

  setShapes: (shapes) =>
    set((state) => ({
      history: [...state.history, createSnapshot(state)],
      future: [],
      shapes: shapes.map(cloneShape),
    })),

  clearShapes: () =>
    set((state) => ({
      history: [...state.history, createSnapshot(state)],
      future: [],
      shapes: [],
      selectedShapeId: null,
    })),

  selectShape: (shapeId) =>
    set({
      selectedShapeId: shapeId,
    }),

  updateShape: (shapeId, updater) =>
    set((state) => ({
      history: [...state.history, createSnapshot(state)],
      future: [],
      shapes: state.shapes.map((shape) =>
        shape.id === shapeId ? cloneShape(updater(shape)) : cloneShape(shape)
      ),
    })),

  deleteShape: (shapeId) =>
    set((state) => ({
      history: [...state.history, createSnapshot(state)],
      future: [],
      shapes: state.shapes.filter((shape) => shape.id !== shapeId),
      selectedShapeId: state.selectedShapeId === shapeId ? null : state.selectedShapeId,
    })),

  undo: () =>
    set((state) => {
      if (state.history.length === 0) {
        return state;
      }

      const previousSnapshot = state.history[state.history.length - 1];

      return {
        history: state.history.slice(0, -1),
        future: [createSnapshot(state), ...state.future],
        shapes: previousSnapshot.shapes.map(cloneShape),
        selectedShapeId: previousSnapshot.selectedShapeId,
      };
    }),

  redo: () =>
    set((state) => {
      if (state.future.length === 0) {
        return state;
      }

      const nextSnapshot = state.future[0];

      return {
        history: [...state.history, createSnapshot(state)],
        future: state.future.slice(1),
        shapes: nextSnapshot.shapes.map(cloneShape),
        selectedShapeId: nextSnapshot.selectedShapeId,
      };
    }),

  setSelectedColor: (color) =>
    set({
      selectedColor: color,
    }),

  setColorForSelectedShape: (color) =>
    set((state) => {
      if (!state.selectedShapeId) {
        return {
          selectedColor: color,
        };
      }

      return {
        history: [...state.history, createSnapshot(state)],
        future: [],
        selectedColor: color,
        shapes: state.shapes.map((shape) =>
          shape.id === state.selectedShapeId ? { ...shape, color } : shape
        ),
      };
    }),

  setSelectedWidth: (width) =>
    set({
      selectedWidth: width,
    }),

  setWidthForSelectedShape: (width) =>
    set((state) => {
      if (!state.selectedShapeId) {
        return {
          selectedWidth: width,
        };
      }

      return {
        history: [...state.history, createSnapshot(state)],
        future: [],
        selectedWidth: width,
        shapes: state.shapes.map((shape) =>
          shape.id === state.selectedShapeId ? { ...shape, width } : shape
        ),
      };
    }),

  setZoom: (zoom) =>
    set({
      zoom: Math.max(0.5, Math.min(2.5, zoom)),
    }),

  setPan: (pan) =>
    set({
      pan,
    }),

  adjustZoom: (delta, center) =>
    set((state) => ({
      zoom: Math.max(0.5, Math.min(2.5, state.zoom + delta)),
      pan: center
        ? {
            x: state.pan.x + (center.x * delta) / 2,
            y: state.pan.y + (center.y * delta) / 2,
          }
        : state.pan,
    })),

  setCollaborationRoom: (roomId) =>
    set((state) => ({
      collaboration: {
        ...state.collaboration,
        roomId,
      },
    })),

  setCollaborationStatus: (status) =>
    set((state) => ({
      collaboration: {
        ...state.collaboration,
        ...status,
      },
    })),

  setCollaborationSyncing: (value) =>
    set((state) => ({
      collaboration: {
        ...state.collaboration,
        syncInProgress: value,
      },
    })),

  setCollaborationPresence: (users) =>
    set((state) => ({
      collaboration: {
        ...state.collaboration,
        remoteUsers: users,
      },
    })),

  setRemoteCursor: (userId, cursor) =>
    set((state) => {
      const nextCursors = { ...state.collaboration.remoteCursors };

      if (cursor) {
        nextCursors[userId] = cursor;
      } else {
        delete nextCursors[userId];
      }

      return {
        collaboration: {
          ...state.collaboration,
          remoteCursors: nextCursors,
        },
      };
    }),

  applyRemoteCanvasState: (state) =>
    set((currentState) => {
      const incomingVersion = state.version ?? currentState.collaboration.version;

      if (incomingVersion <= currentState.collaboration.version) {
        return {
          ...currentState,
          collaboration: {
            ...currentState.collaboration,
            syncInProgress: false,
          },
        };
      }

      return {
        ...currentState,
        collaboration: {
          ...currentState.collaboration,
          syncInProgress: false,
          version: incomingVersion,
        },
        shapes: (state.shapes ?? []).filter((shape) => !(state.deletedShapeIds ?? []).includes(shape.id)).map(cloneShape),
        selectedShapeId: state.selectedShapeId ?? null,
      };
    }),
}));