import type { Point, Shape } from "../types/canvas";

export interface ShapeBounds {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

export type ResizeHandle =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "left"
  | "right"
  | "top"
  | "bottom";

const tolerance = 8;

const getDistanceToSegment = (point: Point, start: Point, end: Point) => {
  const dx = end.x - start.x;
  const dy = end.y - start.y;

  if (dx === 0 && dy === 0) {
    return Math.hypot(point.x - start.x, point.y - start.y);
  }

  const t = Math.max(
    0,
    Math.min(
      1,
      ((point.x - start.x) * dx + (point.y - start.y) * dy) / (dx * dx + dy * dy)
    )
  );

  const projectionX = start.x + t * dx;
  const projectionY = start.y + t * dy;

  return Math.hypot(point.x - projectionX, point.y - projectionY);
};

export const getShapeBounds = (shape: Shape): ShapeBounds => {
  switch (shape.tool) {
    case "pencil": {
      const points = shape.points;
      const minX = Math.min(...points.map((point) => point.x));
      const minY = Math.min(...points.map((point) => point.y));
      const maxX = Math.max(...points.map((point) => point.x));
      const maxY = Math.max(...points.map((point) => point.y));

      return { minX, minY, maxX, maxY };
    }

    case "rectangle": {
      return {
        minX: Math.min(shape.start.x, shape.end.x),
        minY: Math.min(shape.start.y, shape.end.y),
        maxX: Math.max(shape.start.x, shape.end.x),
        maxY: Math.max(shape.start.y, shape.end.y),
      };
    }

    case "circle": {
      return {
        minX: shape.center.x - shape.radius,
        minY: shape.center.y - shape.radius,
        maxX: shape.center.x + shape.radius,
        maxY: shape.center.y + shape.radius,
      };
    }

    case "line":
    case "arrow": {
      return {
        minX: Math.min(shape.start.x, shape.end.x),
        minY: Math.min(shape.start.y, shape.end.y),
        maxX: Math.max(shape.start.x, shape.end.x),
        maxY: Math.max(shape.start.y, shape.end.y),
      };
    }

    default:
      return { minX: 0, minY: 0, maxX: 0, maxY: 0 };
  }
};

export const moveShape = <T extends Shape>(shape: T, delta: Point): T => {
  switch (shape.tool) {
    case "pencil":
      return {
        ...shape,
        points: shape.points.map((point) => ({
          x: point.x + delta.x,
          y: point.y + delta.y,
        })),
      } as T;

    case "rectangle":
      return {
        ...shape,
        start: {
          x: shape.start.x + delta.x,
          y: shape.start.y + delta.y,
        },
        end: {
          x: shape.end.x + delta.x,
          y: shape.end.y + delta.y,
        },
      } as T;

    case "circle":
      return {
        ...shape,
        center: {
          x: shape.center.x + delta.x,
          y: shape.center.y + delta.y,
        },
      } as T;

    case "line":
    case "arrow":
      return {
        ...shape,
        start: {
          x: shape.start.x + delta.x,
          y: shape.start.y + delta.y,
        },
        end: {
          x: shape.end.x + delta.x,
          y: shape.end.y + delta.y,
        },
      } as T;

    default:
      return shape;
  }
};

export const getResizeHandle = (point: Point, shape: Shape): ResizeHandle | null => {
  const bounds = getShapeBounds(shape);
  const handleSize = 8;

  const points = [
    { name: "top-left" as const, x: bounds.minX, y: bounds.minY },
    { name: "top-right" as const, x: bounds.maxX, y: bounds.minY },
    { name: "bottom-left" as const, x: bounds.minX, y: bounds.maxY },
    { name: "bottom-right" as const, x: bounds.maxX, y: bounds.maxY },
    { name: "left" as const, x: bounds.minX, y: (bounds.minY + bounds.maxY) / 2 },
    { name: "right" as const, x: bounds.maxX, y: (bounds.minY + bounds.maxY) / 2 },
    { name: "top" as const, x: (bounds.minX + bounds.maxX) / 2, y: bounds.minY },
    { name: "bottom" as const, x: (bounds.minX + bounds.maxX) / 2, y: bounds.maxY },
  ];

  const match = points.find((handle) => {
    return (
      Math.abs(point.x - handle.x) <= handleSize &&
      Math.abs(point.y - handle.y) <= handleSize
    );
  });

  return match?.name ?? null;
};

export const resizeShape = (shape: Shape, handle: ResizeHandle, point: Point): Shape => {
  switch (shape.tool) {
    case "rectangle": {
      const start = { ...shape.start };
      const end = { ...shape.end };

      if (handle.includes("left")) {
        start.x = point.x;
      }
      if (handle.includes("right")) {
        end.x = point.x;
      }
      if (handle.includes("top")) {
        start.y = point.y;
      }
      if (handle.includes("bottom")) {
        end.y = point.y;
      }

      return {
        ...shape,
        start,
        end,
      };
    }

    case "circle": {
      const center = { ...shape.center };
      const radius = Math.max(1, Math.hypot(point.x - center.x, point.y - center.y));
      return {
        ...shape,
        radius,
      };
    }

    case "line": {
      const start = { ...shape.start };
      const end = { ...shape.end };
      if (handle === "top-left" || handle === "left" || handle === "top") {
        start.x = point.x;
        start.y = point.y;
      }
      if (handle === "bottom-right" || handle === "right" || handle === "bottom") {
        end.x = point.x;
        end.y = point.y;
      }
      return { ...shape, start, end };
    }

    case "arrow": {
      const start = { ...shape.start };
      const end = { ...shape.end };
      if (handle === "top-left" || handle === "left" || handle === "top") {
        start.x = point.x;
        start.y = point.y;
      }
      if (handle === "bottom-right" || handle === "right" || handle === "bottom") {
        end.x = point.x;
        end.y = point.y;
      }
      return { ...shape, start, end };
    }

    default:
      return shape;
  }
};

export const isPointInShape = (point: Point, shape: Shape) => {
  switch (shape.tool) {
    case "pencil": {
      if (shape.points.length < 2) {
        return false;
      }

      for (let index = 1; index < shape.points.length; index += 1) {
        if (
          getDistanceToSegment(point, shape.points[index - 1], shape.points[index]) <=
            tolerance
        ) {
          return true;
        }
      }

      return false;
    }

    case "rectangle": {
      const bounds = getShapeBounds(shape);
      return (
        point.x >= bounds.minX - tolerance &&
        point.x <= bounds.maxX + tolerance &&
        point.y >= bounds.minY - tolerance &&
        point.y <= bounds.maxY + tolerance
      );
    }

    case "circle": {
      return (
        Math.hypot(point.x - shape.center.x, point.y - shape.center.y) <=
        shape.radius + tolerance
      );
    }

    case "line":
    case "arrow": {
      return getDistanceToSegment(point, shape.start, shape.end) <= tolerance;
    }

    default:
      return false;
  }
};
