import jsPDF from "jspdf";
import type { Shape } from "../types/canvas";
import { CanvasRenderer } from "../renderers/CanvasRenderer";

const createExportCanvas = (width: number, height: number) => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
};

export const exportCanvasAsPng = async (shapes: Shape[], options: { background: string; scale: number } = { background: "#ffffff", scale: 2 }) => {
  const width = 1600 * options.scale;
  const height = 900 * options.scale;
  const canvas = createExportCanvas(width, height);
  const ctx = canvas.getContext("2d");

  if (!ctx) throw new Error("Unable to create export canvas");

  if (options.background !== "transparent") {
    ctx.fillStyle = options.background;
    ctx.fillRect(0, 0, width, height);
  }

  ctx.scale(options.scale, options.scale);

  const renderer = new CanvasRenderer(ctx);
  renderer.render(shapes, null, { zoom: 1, pan: { x: 0, y: 0 } });

  const link = document.createElement("a");
  link.download = "canvas-export.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
};

export const exportCanvasAsPdf = async (shapes: Shape[], options: { background: string; scale: number } = { background: "#ffffff", scale: 2 }) => {
  const width = 1600;
  const height = 900;
  const canvas = createExportCanvas(width * options.scale, height * options.scale);
  const ctx = canvas.getContext("2d");

  if (!ctx) throw new Error("Unable to create export canvas");

  if (options.background !== "transparent") {
    ctx.fillStyle = options.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  ctx.scale(options.scale, options.scale);

  const renderer = new CanvasRenderer(ctx);
  renderer.render(shapes, null, { zoom: 1, pan: { x: 0, y: 0 } });

  const pdf = new jsPDF({ orientation: "landscape", unit: "px", format: [width, height] });
  pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, width, height);
  pdf.save("canvas-export.pdf");
};
