import { useRef } from "react";
import { CanvasContext } from "./CanvasContext";

interface Props {
  children: React.ReactNode;
}

const CanvasProvider = ({ children }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  return (
    <CanvasContext.Provider
      value={{
        canvasRef,
      }}
    >
      {children}
    </CanvasContext.Provider>
  );
};

export default CanvasProvider;