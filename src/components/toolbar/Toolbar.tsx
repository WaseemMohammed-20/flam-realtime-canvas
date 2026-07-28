import {
  MousePointer2,
  Pencil,
  Square,
  Circle,
  Slash,
  MoveRight,
  Eraser,
  Trash2,
  Download,
  Share2,
  Palette,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { useCanvasStore } from "../../store/canvasStore";
import { exportCanvasAsPdf, exportCanvasAsPng } from "../../utils/export";
import { connectCollaboration, disconnectCollaboration, sendCursor } from "../../services/collaboration";
import { useEffect, useState } from "react";
import { ActionButton, GlassPanel } from "../ui/GlassPanel";

const Toolbar = () => {
  const {
    activeTool,
    setActiveTool,
    selectedShapeId,
    deleteShape,
    selectShape,
    selectedColor,
    selectedWidth,
    setSelectedColor,
    setColorForSelectedShape,
    setSelectedWidth,
    setWidthForSelectedShape,
    undo,
    shapes,
    collaboration,
    setCollaborationRoom,
    setCollaborationStatus,
  } = useCanvasStore();
  const [exportBackground, setExportBackground] = useState("#ffffff");
  const [roomId, setRoomId] = useState(collaboration.roomId);
  const [userName, setUserName] = useState("Guest");

  const handleDelete = () => {
    if (!selectedShapeId) return;

    deleteShape(selectedShapeId);
    selectShape(null);
  };

  const handleColorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextColor = event.target.value;
    setSelectedColor(nextColor);
    setColorForSelectedShape(nextColor);
  };

  const handleWidthChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextWidth = Number(event.target.value);
    setSelectedWidth(nextWidth);
    setWidthForSelectedShape(nextWidth);
  };

  useEffect(() => {
    setRoomId(collaboration.roomId);
  }, [collaboration.roomId]);

  const handleExport = async (format: "png" | "pdf") => {
    if (format === "png") {
      await exportCanvasAsPng(shapes, { background: exportBackground, scale: 2 });
      return;
    }

    await exportCanvasAsPdf(shapes, { background: exportBackground, scale: 2 });
  };

  const handleCollaborationToggle = () => {
    if (collaboration.isConnected) {
      disconnectCollaboration();
      setCollaborationStatus({ isConnected: false, isConnecting: false });
      return;
    }

    setCollaborationStatus({ isConnecting: true, error: null });
    setCollaborationRoom(roomId);
    connectCollaboration(roomId, userName);
  };

  const handleCursorMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const cursor = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    sendCursor(roomId, cursor);
  };

  const tools = [
    { id: "select", icon: MousePointer2, label: "Select" },
    { id: "pencil", icon: Pencil, label: "Pencil" },
    { id: "rectangle", icon: Square, label: "Rectangle" },
    { id: "circle", icon: Circle, label: "Circle" },
    { id: "line", icon: Slash, label: "Line" },
    { id: "arrow", icon: MoveRight, label: "Arrow" },
    { id: "eraser", icon: Eraser, label: "Eraser" },
  ] as const;

  return (
    <div className="absolute left-4 top-24 z-50 w-[290px] sm:left-6">
      <GlassPanel className="flex flex-col gap-3 p-3 shadow-[0_30px_80px_rgba(2,8,23,0.5)]" onMouseMove={handleCursorMove}>
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
          <Sparkles size={16} className="text-blue-300" />
          <div>
            <p className="text-sm font-semibold text-slate-100">Tools</p>
            <p className="text-[11px] text-slate-400">Precision drawing controls</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <ActionButton
                key={tool.id}
                active={activeTool === tool.id}
                tone={activeTool === tool.id ? "primary" : "ghost"}
                onClick={() => setActiveTool(tool.id as any)}
                className="justify-start px-3 py-2.5"
              >
                <Icon size={16} />
                <span className="text-sm">{tool.label}</span>
              </ActionButton>
            );
          })}
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-3">
          <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-400">
            <Palette size={14} />
            Style
          </div>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={selectedColor}
              onChange={handleColorChange}
              className="h-9 w-9 cursor-pointer rounded-xl border border-white/10 bg-transparent p-0"
              aria-label="Choose color"
            />
            <label className="flex flex-1 items-center gap-2 rounded-xl border border-white/10 bg-slate-900/70 px-2 py-2 text-xs text-slate-300">
              <SlidersHorizontal size={14} />
              <select
                value={selectedWidth}
                onChange={handleWidthChange}
                className="w-full rounded-lg bg-transparent px-1 py-1 text-slate-100 outline-none"
              >
                {[1, 2, 4, 6, 8, 10].map((width) => (
                  <option key={width} value={width} className="bg-slate-900 text-slate-100">
                    {width}px
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="space-y-2 rounded-2xl border border-white/10 bg-slate-950/50 p-3 text-xs text-slate-300">
          <label className="flex flex-col gap-1">
            <span className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Room</span>
            <input value={roomId} onChange={(event) => setRoomId(event.target.value)} className="rounded-xl border border-white/10 bg-slate-900/80 px-2.5 py-2 text-slate-100 outline-none" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Name</span>
            <input value={userName} onChange={(event) => setUserName(event.target.value)} className="rounded-xl border border-white/10 bg-slate-900/80 px-2.5 py-2 text-slate-100 outline-none" />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <ActionButton onClick={handleCollaborationToggle} tone="success" className="justify-center px-3 py-2.5">
            <Share2 size={15} />
            {collaboration.isConnected ? "Disconnect" : collaboration.isConnecting ? "Connecting" : "Connect"}
          </ActionButton>
          <ActionButton tone="primary" onClick={() => handleExport("png")} className="justify-center px-3 py-2.5">
            <Download size={15} />
            PNG
          </ActionButton>
          <ActionButton tone="ghost" onClick={() => handleExport("pdf")} className="justify-center px-3 py-2.5">
            <Download size={15} />
            PDF
          </ActionButton>
          <ActionButton tone="ghost" onClick={undo} className="justify-center px-3 py-2.5">
            Undo
          </ActionButton>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/50 px-3 py-2 text-xs text-slate-300">
          <span className="text-slate-400">Background</span>
          <select value={exportBackground} onChange={(event) => setExportBackground(event.target.value)} className="flex-1 rounded-lg border border-white/10 bg-slate-900/80 px-2 py-1 text-slate-100 outline-none">
            <option value="#ffffff">White</option>
            <option value="transparent">Transparent</option>
            <option value="#0f172a">Dark</option>
          </select>
        </div>

        <ActionButton onClick={handleDelete} tone="danger" className="justify-center px-3 py-2.5" disabled={!selectedShapeId}>
          <Trash2 size={15} />
          Delete selected
        </ActionButton>
      </GlassPanel>
    </div>
  );
};

export default Toolbar;