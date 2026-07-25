import { useEffect, useRef } from "react";
import { broadcastCanvasState, sendCursor } from "../../services/collaboration";
import { useCanvas } from "../../canvas/useCanvas";
import { CanvasEngine } from "../../canvas/CanvasEngine";
import { CanvasRenderer } from "../../renderers/CanvasRenderer";
import { useCanvasStore } from "../../store/canvasStore";
import { generateId } from "../../utils/id";
import { getResizeHandle, isPointInShape, moveShape, resizeShape } from "../../utils/selection";

import type {
  Shape,
  Point,
  PencilStroke,
  RectangleShape,
  CircleShape,
  LineShape,
  ArrowShape,
} from "../../types/canvas";

const Canvas = () => {
  const { canvasRef } = useCanvas();

  const {
    activeTool,
    shapes,
    addShape,
    selectedShapeId,
    selectShape,
    updateShape,
    deleteShape,
    undo,
    redo,
    selectedColor,
    selectedWidth,
    zoom,
    pan,
    setZoom,
    setPan,
    collaboration,
  } = useCanvasStore();

  const currentShape = useRef<Shape | null>(null);
  const lastBroadcastRef = useRef<string>("");
  const dragState = useRef<{
    shapeId: string | null;
    startPoint: Point | null;
    mode: "move" | "resize" | null;
    handle: string | null;
  }>({
    shapeId: null,
    startPoint: null,
    mode: null,
    handle: null,
  });

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const engine = new CanvasEngine(canvas);

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight - 64;

      redraw();
    };

    const getPoint = (e: MouseEvent): Point => {
      const rect = canvas.getBoundingClientRect();

      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const toWorldPoint = (point: Point): Point => ({
      x: (point.x - pan.x) / zoom,
      y: (point.y - pan.y) / zoom,
    });

    const redraw = () => {
      engine.render();

      const renderer = new CanvasRenderer(engine.getContext());

      const allShapes = [...shapes];

      if (currentShape.current) {
        allShapes.push(currentShape.current);
      }

      renderer.render(allShapes, selectedShapeId, { zoom, pan }, collaboration.remoteUsers.map((user) => ({
        id: user.id,
        name: user.name,
        color: user.color,
        cursor: collaboration.remoteCursors[user.id],
      })));
    };

    resizeCanvas();

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();

      if (activeTool !== "select") return;

      const point = getPoint(e);
      const worldPoint = toWorldPoint(point);
      const targetShape = [...shapes].reverse().find((shape) => isPointInShape(worldPoint, shape));

      if (targetShape) {
        deleteShape(targetShape.id);
        selectShape(null);
        redraw();
      }
    };

    let isPanning = false;
    let panStart: Point | null = null;
    let viewportStart: { x: number; y: number } | null = null;
    let isSpacePressed = false;

    const handleMouseDown = (e: MouseEvent) => {
      const point = getPoint(e);
      sendCursor(collaboration.roomId, point);

      if (e.button === 1 || (e.button === 0 && e.altKey) || (e.button === 0 && isSpacePressed)) {
        e.preventDefault();
        isPanning = true;
        panStart = point;
        viewportStart = { x: pan.x, y: pan.y };
        return;
      }

      if (e.button === 0 && (e.target as HTMLElement).tagName === "CANVAS" && (e as MouseEvent).shiftKey) {
        e.preventDefault();
        isPanning = true;
        panStart = point;
        viewportStart = { x: pan.x, y: pan.y };
        return;
      }

      const worldPoint = toWorldPoint(point);

      if (activeTool === "select") {
        const targetShape = [...shapes].reverse().find((shape) => isPointInShape(worldPoint, shape));

        if (targetShape) {
          const handle = getResizeHandle(worldPoint, targetShape);

          selectShape(targetShape.id);
          dragState.current = {
            shapeId: targetShape.id,
            startPoint: worldPoint,
            mode: handle ? "resize" : "move",
            handle,
          };
        } else {
          selectShape(null);
          dragState.current = {
            shapeId: null,
            startPoint: null,
            mode: null,
            handle: null,
          };
        }

        redraw();
        return;
      }

      switch (activeTool) {
        case "pencil":
          currentShape.current = {
            id: generateId(),
            tool: "pencil",
            color: selectedColor,
            width: selectedWidth,
            points: [worldPoint],
          } as PencilStroke;
          break;

        case "rectangle":
          currentShape.current = {
            id: generateId(),
            tool: "rectangle",
            color: selectedColor,
            width: selectedWidth,
            start: worldPoint,
            end: worldPoint,
          } as RectangleShape;
          break;

        case "circle":
          currentShape.current = {
            id: generateId(),
            tool: "circle",
            color: selectedColor,
            width: selectedWidth,
            center: worldPoint,
            radius: 0,
          } as CircleShape;
          break;

        case "line":
          currentShape.current = {
            id: generateId(),
            tool: "line",
            color: selectedColor,
            width: selectedWidth,
            start: worldPoint,
            end: worldPoint,
          } as LineShape;
          break;

        case "arrow":
          currentShape.current = {
            id: generateId(),
            tool: "arrow",
            color: selectedColor,
            width: selectedWidth,
            start: worldPoint,
            end: worldPoint,
          } as ArrowShape;
          break;
      }

      redraw();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const point = getPoint(e);
      const worldPoint = toWorldPoint(point);
      sendCursor(collaboration.roomId, point);

      if (isPanning && panStart && viewportStart) {
        const deltaX = point.x - panStart.x;
        const deltaY = point.y - panStart.y;
        setPan({ x: viewportStart.x + deltaX, y: viewportStart.y + deltaY });
        redraw();
        return;
      }

      if (activeTool === "eraser") {
        const touchedShape = [...shapes].reverse().find((shape) => isPointInShape(worldPoint, shape));

        if (touchedShape) {
          deleteShape(touchedShape.id);
          selectShape(null);
        }

        redraw();
        return;
      }

      if (activeTool === "select" && dragState.current.shapeId) {
        const startPoint = dragState.current.startPoint;

        if (!startPoint) return;

        const targetShape = shapes.find((shape) => shape.id === dragState.current.shapeId);

        if (!targetShape) return;

        if (dragState.current.mode === "resize" && dragState.current.handle) {
          updateShape(targetShape.id, (shape) => resizeShape(shape, dragState.current.handle as any, worldPoint));
        } else {
          const delta = {
            x: worldPoint.x - startPoint.x,
            y: worldPoint.y - startPoint.y,
          };

          updateShape(targetShape.id, (shape) => moveShape(shape, delta));
        }

        dragState.current.startPoint = worldPoint;
        redraw();
        return;
      }

      if (!currentShape.current) return;

      switch (currentShape.current.tool) {
        case "pencil":
          currentShape.current.points.push(worldPoint);
          break;

        case "rectangle":
          currentShape.current.end = worldPoint;
          break;

        case "circle":
          currentShape.current.radius = Math.hypot(
            worldPoint.x - currentShape.current.center.x,
            worldPoint.y - currentShape.current.center.y
          );
          break;

        case "line":
          currentShape.current.end = worldPoint;
          break;

        case "arrow":
          currentShape.current.end = worldPoint;
          break;
      }
      

      redraw();
    };

    const handleMouseUp = () => {
      if (isPanning) {
        isPanning = false;
        panStart = null;
        viewportStart = null;
        return;
      }

      if (activeTool === "select") {
        dragState.current = {
          shapeId: null,
          startPoint: null,
          mode: null,
          handle: null,
        };
        return;
      }

      if (!currentShape.current) return;

      addShape(currentShape.current);
      currentShape.current = null;

      redraw();
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const zoomDelta = e.deltaY < 0 ? 0.1 : -0.1;
      const nextZoom = Math.max(0.5, Math.min(2.5, zoom + zoomDelta));
      setZoom(nextZoom);
      redraw();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        isSpacePressed = true;
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z") {
        event.preventDefault();
        if (event.shiftKey) {
          redo();
        } else {
          undo();
        }
        redraw();
        return;
      }

      if (event.key === "Delete" || event.key === "Backspace") {
        if (selectedShapeId) {
          deleteShape(selectedShapeId);
          selectShape(null);
          redraw();
        }
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        isSpacePressed = false;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    canvas.addEventListener("contextmenu", handleContextMenu);
    canvas.addEventListener("mousedown", handleMouseDown);
    canvas.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("resize", resizeCanvas);
    canvas.addEventListener("wheel", handleWheel);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      canvas.removeEventListener("contextmenu", handleContextMenu);
      canvas.removeEventListener("mousedown", handleMouseDown);
      canvas.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("resize", resizeCanvas);
      canvas.removeEventListener("wheel", handleWheel);
    };
  }, [canvasRef, activeTool, shapes, addShape, selectedShapeId, selectShape, updateShape, deleteShape, undo, redo, selectedColor, selectedWidth, zoom, pan, setZoom, setPan]);

  useEffect(() => {
    if (!collaboration.isConnected || !collaboration.roomId) return;

    const snapshotKey = JSON.stringify({ shapes, selectedShapeId });

    if (lastBroadcastRef.current === snapshotKey) return;

    lastBroadcastRef.current = snapshotKey;
    broadcastCanvasState(collaboration.roomId, {
      shapes,
      selectedShapeId,
      version: collaboration.version + 1,
    });
  }, [collaboration.isConnected, collaboration.roomId, collaboration.version, selectedShapeId, shapes]);

  return (
    <main className="flex-1 bg-slate-950">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-crosshair"
      />
    </main>
  );
};

export default Canvas;