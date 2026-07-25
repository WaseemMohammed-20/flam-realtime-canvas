export type Tool =
  | "select"
  | "pencil"
  | "rectangle"
  | "circle"
  | "line"
  | "arrow"
  | "eraser";

export interface Point {
  x: number;
  y: number;
}

export interface BaseShape {
  id: string;
  color: string;
  width: number;
}

export interface PencilStroke extends BaseShape {
  tool: "pencil";
  points: Point[];
}

export interface RectangleShape extends BaseShape {
  tool: "rectangle";
  start: Point;
  end: Point;
}

export interface CircleShape extends BaseShape {
  tool: "circle";
  center: Point;
  radius: number;
}

export interface LineShape extends BaseShape {
  tool: "line";
  start: Point;
  end: Point;
}

export interface ArrowShape extends BaseShape {
  tool: "arrow";
  start: Point;
  end: Point;
}

export type Shape =
  | PencilStroke
  | RectangleShape
  | CircleShape
  | LineShape
  | ArrowShape;