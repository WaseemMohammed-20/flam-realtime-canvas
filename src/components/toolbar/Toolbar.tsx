import { useState } from "react";
import { motion } from "framer-motion";
import {
  MousePointer2,
  Pencil,
  Square,
  Circle,
  Slash,
  Type,
  Eraser,
} from "lucide-react";
import type { Tool } from "../../types/canvas";
const Toolbar = () => {
  const [activeTool, setActiveTool] = useState<Tool>("select");

  const tools = [
    { id: "select", icon: MousePointer2, label: "Select" },
    { id: "pencil", icon: Pencil, label: "Pencil" },
    { id: "rectangle", icon: Square, label: "Rectangle" },
    { id: "circle", icon: Circle, label: "Circle" },
    { id: "line", icon: Slash, label: "Line" },
    { id: "text", icon: Type, label: "Text" },
    { id: "eraser", icon: Eraser, label: "Eraser" },
  ] as const;

  return (
    <div className="absolute left-6 top-24 z-50">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-3 flex flex-col gap-2">

        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <motion.button
              key={tool.id}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTool(tool.id)}
              className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-all
              ${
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
      </div>
    </div>
  );
};

export default Toolbar;