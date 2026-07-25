import type { Point } from "../types/canvas";

export class Stroke {
  points: Point[] = [];
  color: string;
  width: number;

  constructor(color: string = "#ffffff", width: number = 3) {
    this.color = color;
    this.width = width;
  }

  addPoint(point: Point) {
    this.points.push(point);
  }
}