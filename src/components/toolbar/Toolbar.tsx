import { motion } from "framer-motion";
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
} from "lucide-react";
import { useCanvasStore } from "../../store/canvasStore";
import { exportCanvasAsPdf, exportCanvasAsPng } from "../../utils/export";
import { connectCollaboration, disconnectCollaboration, sendCursor } from "../../services/collaboration";
import { useEffect, useState } from "react";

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
    redo,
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
    <div className="absolute left-6 top-24 z-50">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-3 flex flex-col gap-2" onMouseMove={handleCursorMove}>
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <motion.button
              key={tool.id}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTool(tool.id as any)}
              className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-all ${
                activeTool === tool.id
                  ? "bg-indigo-600 text-white"
                  : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <Icon size={18} />
              <span className="text-sm">{tool.label}</span>
            </motion.button>
          );
        })}

        <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-800/70 px-2 py-2">
          <input
            type="color"
            value={selectedColor}
            onChange={handleColorChange}
            className="h-8 w-8 cursor-pointer rounded border-0 bg-transparent p-0"
            aria-label="Choose color"
          />
          <span className="text-xs text-slate-300">Color</span>
        </div>

        <label className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-800/70 px-2 py-2 text-xs text-slate-300">
          <span>Width</span>
          <select
            value={selectedWidth}
            onChange={handleWidthChange}
            className="rounded bg-slate-900 px-2 py-1 text-slate-100"
          >
            {[1, 2, 4, 6, 8, 10].map((width) => (
              <option key={width} value={width}>
                {width}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 rounded-xl border border-slate-800 bg-slate-800/70 px-2 py-2 text-xs text-slate-300">
          <span>Room</span>
          <input value={roomId} onChange={(event) => setRoomId(event.target.value)} className="rounded bg-slate-900 px-2 py-1 text-slate-100" />
        </label>

        <label className="flex flex-col gap-1 rounded-xl border border-slate-800 bg-slate-800/70 px-2 py-2 text-xs text-slate-300">
          <span>Name</span>
          <input value={userName} onChange={(event) => setUserName(event.target.value)} className="rounded bg-slate-900 px-2 py-1 text-slate-100" />
        </label>

        <button onClick={handleCollaborationToggle} className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-2 text-sm text-white hover:bg-emerald-500">
          <Share2 size={16} />
          {collaboration.isConnected ? "Disconnect" : collaboration.isConnecting ? "Connecting..." : "Connect"}
        </button>

        <label className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-800/70 px-2 py-2 text-xs text-slate-300">
          <span>Bg</span>
          <select value={exportBackground} onChange={(event) => setExportBackground(event.target.value)} className="rounded bg-slate-900 px-2 py-1 text-slate-100">
            <option value="#ffffff">White</option>
            <option value="transparent">Transparent</option>
            <option value="#0f172a">Dark</option>
          </select>
        </label>

        <button onClick={() => handleExport("png")} className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3 py-2 text-sm text-white hover:bg-indigo-500">
          <Download size={16} />
          Export PNG
        </button>

        <button onClick={() => handleExport("pdf")} className="flex items-center justify-center gap-2 rounded-xl bg-fuchsia-600 px-3 py-2 text-sm text-white hover:bg-fuchsia-500">
          <Download size={16} />
          Export PDF
        </button>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={undo}
          className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700"
        >
          <span className="text-sm">Undo</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={redo}
          className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700"
        >
          <span className="text-sm">Redo</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleDelete}
          disabled={!selectedShapeId}
          className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-all ${
            selectedShapeId
              ? "bg-rose-600 text-white hover:bg-rose-700"
              : "bg-slate-800 text-slate-500 cursor-not-allowed"
          }`}
        >
          <Trash2 size={18} />
          <span className="text-sm">Delete</span>
        </motion.button>
      </div>
    </div>
  );
};

export default Toolbar;