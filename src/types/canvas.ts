export type Tool =
  | "select"
  | "pencil"
  | "rectangle"
  | "circle"
  | "line"
  | "text"
  | "eraser";

export interface ToolbarItem {
  id: Tool;
  label: string;
}