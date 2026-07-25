import { createContext } from "react";

export interface CanvasContextType {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

export const CanvasContext = createContext<CanvasContextType | null>(null);