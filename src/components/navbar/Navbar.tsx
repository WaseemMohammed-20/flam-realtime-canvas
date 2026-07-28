import { motion } from "framer-motion";
import { Download, PenTool, Redo2, Search, Settings, Share2, Undo2 } from "lucide-react";
import { useState } from "react";
import { useCanvasStore } from "../../store/canvasStore";
import { ActionButton } from "../ui/GlassPanel";

const Navbar = () => {
  const { undo, redo } = useCanvasStore();
  const [searchValue, setSearchValue] = useState("");

  return (
    <header className="relative z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-xl sm:px-6">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-[0_10px_25px_rgba(37,99,235,0.18)]">
          <PenTool size={20} />
        </div>

        <div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-900">Flam Canvas</h1>
          <p className="text-xs text-slate-500">Real-time collaboration workspace</p>
        </div>
      </div>

      <label className="hidden items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 md:flex">
        <Search size={16} className="text-slate-400" />
        <input
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          placeholder="Search board"
          className="w-40 bg-transparent outline-none placeholder:text-slate-400"
          aria-label="Search board"
        />
      </label>

      <div className="hidden items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-2 py-2 shadow-inner sm:flex">
        <ActionButton tone="ghost" onClick={undo} className="rounded-full p-2.5">
          <Undo2 size={16} />
        </ActionButton>
        <ActionButton tone="ghost" onClick={redo} className="rounded-full p-2.5">
          <Redo2 size={16} />
        </ActionButton>
      </div>

      <div className="flex items-center gap-2">
        <ActionButton tone="ghost" className="hidden sm:inline-flex">
          <Share2 size={16} />
          Share
        </ActionButton>
        <ActionButton tone="primary" className="px-4 py-2.5">
          <Download size={16} />
          Export
        </ActionButton>
        <motion.button
          whileHover={{ rotate: 90, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50"
          aria-label="Open settings"
        >
          <Settings size={18} />
        </motion.button>
      </div>
    </header>
  );
};

export default Navbar;