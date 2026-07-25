import type {
  Shape,
  PencilStroke,
  RectangleShape,
  CircleShape,
  LineShape,
  ArrowShape,
} from "../types/canvas";
import { getShapeBounds } from "../utils/selection";

export class CanvasRenderer {
  private ctx: CanvasRenderingContext2D;

  constructor(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx;
  }

  render(shapes: Shape[], selectedShapeId: string | null = null, transform: { zoom: number; pan: { x: number; y: number } } = { zoom: 1, pan: { x: 0, y: 0 } }, collaborators: Array<{ id: string; name: string; color: string; cursor?: { x: number; y: number } }> = []) {
    this.ctx.save();
    this.ctx.translate(transform.pan.x, transform.pan.y);
    this.ctx.scale(transform.zoom, transform.zoom);

    for (const shape of shapes) {
      switch (shape.tool) {
        case "pencil":
          this.drawPencil(shape);
          break;

        case "rectangle":
          this.drawRectangle(shape);
          break;

        case "circle":
          this.drawCircle(shape);
          break;

        case "line":
          this.drawLine(shape);
          break;

        case "arrow":
          this.drawArrow(shape);
          break;
      }

      if (shape.id === selectedShapeId) {
        this.drawSelectionBox(shape);
      }
    }

    for (const collaborator of collaborators) {
      if (collaborator.cursor) {
        this.ctx.save();
        this.ctx.strokeStyle = collaborator.color;
        this.ctx.fillStyle = collaborator.color;
        this.ctx.beginPath();
        this.ctx.arc(collaborator.cursor.x, collaborator.cursor.y, 5, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.fillText(collaborator.name, collaborator.cursor.x + 8, collaborator.cursor.y - 8);
        this.ctx.restore();
      }
    }

    this.ctx.restore();
  }

  private drawPencil(shape: PencilStroke) {
    if (shape.points.length < 2) return;

    this.ctx.beginPath();
    this.ctx.strokeStyle = shape.color;
    this.ctx.lineWidth = shape.width;
    this.ctx.lineCap = "round";
    this.ctx.lineJoin = "round";

    this.ctx.moveTo(shape.points[0].x, shape.points[0].y);

    for (const point of shape.points) {
      this.ctx.lineTo(point.x, point.y);
    }

    this.ctx.stroke();
    this.ctx.closePath();
  }

  private drawRectangle(shape: RectangleShape) {
    this.ctx.beginPath();
    this.ctx.strokeStyle = shape.color;
    this.ctx.lineWidth = shape.width;

    this.ctx.strokeRect(
      shape.start.x,
      shape.start.y,
      shape.end.x - shape.start.x,
      shape.end.y - shape.start.y
    );

    this.ctx.closePath();
  }

  private drawCircle(shape: CircleShape) {
    this.ctx.beginPath();

    this.ctx.strokeStyle = shape.color;
    this.ctx.lineWidth = shape.width;

    this.ctx.arc(
      shape.center.x,
      shape.center.y,
      Math.max(shape.radius, 1),
      0,
      Math.PI * 2
    );

    this.ctx.stroke();
    this.ctx.closePath();
  }

  private drawLine(shape: LineShape) {
    this.ctx.beginPath();

    this.ctx.strokeStyle = shape.color;
    this.ctx.lineWidth = shape.width;
    this.ctx.lineCap = "round";

    this.ctx.moveTo(shape.start.x, shape.start.y);
    this.ctx.lineTo(shape.end.x, shape.end.y);

    this.ctx.stroke();
    this.ctx.closePath();
  }

  private drawArrow(shape: ArrowShape) {
    const { start, end } = shape;

    const headLength = 15;
    const angle = Math.atan2(end.y - start.y, end.x - start.x);

    this.ctx.beginPath();

    this.ctx.strokeStyle = shape.color;
    this.ctx.fillStyle = shape.color;
    this.ctx.lineWidth = shape.width;
    this.ctx.lineCap = "round";

    this.ctx.moveTo(start.x, start.y);
    this.ctx.lineTo(end.x, end.y);

    this.ctx.stroke();

    this.ctx.beginPath();

    this.ctx.moveTo(end.x, end.y);

    this.ctx.lineTo(
      end.x - headLength * Math.cos(angle - Math.PI / 6),
      end.y - headLength * Math.sin(angle - Math.PI / 6)
    );

    this.ctx.lineTo(
      end.x - headLength * Math.cos(angle + Math.PI / 6),
      end.y - headLength * Math.sin(angle + Math.PI / 6)
    );

    this.ctx.closePath();
    this.ctx.fill();
  }

  private drawSelectionBox(shape: Shape) {
    const bounds = getShapeBounds(shape);

    this.ctx.save();
    this.ctx.strokeStyle = "#3b82f6";
    this.ctx.lineWidth = 1.5;
    this.ctx.setLineDash([6, 4]);
    this.ctx.strokeRect(bounds.minX, bounds.minY, bounds.maxX - bounds.minX, bounds.maxY - bounds.minY);

    const handleSize = 7;
    const handles = [
      { x: bounds.minX, y: bounds.minY },
      { x: bounds.maxX, y: bounds.minY },
      { x: bounds.minX, y: bounds.maxY },
      { x: bounds.maxX, y: bounds.maxY },
      { x: bounds.minX, y: (bounds.minY + bounds.maxY) / 2 },
      { x: bounds.maxX, y: (bounds.minY + bounds.maxY) / 2 },
      { x: (bounds.minX + bounds.maxX) / 2, y: bounds.minY },
      { x: (bounds.minX + bounds.maxX) / 2, y: bounds.maxY },
    ];

    this.ctx.fillStyle = "#ffffff";
    this.ctx.strokeStyle = "#3b82f6";
    this.ctx.setLineDash([]);

    for (const handle of handles) {
      this.ctx.fillRect(handle.x - handleSize, handle.y - handleSize, handleSize * 2, handleSize * 2);
      this.ctx.strokeRect(handle.x - handleSize, handle.y - handleSize, handleSize * 2, handleSize * 2);
    }

    this.ctx.restore();
  }
}