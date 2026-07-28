import { motion } from "framer-motion";
import { Undo2, Redo2, Share2, Download, Settings, PenTool } from "lucide-react";
import { useCanvasStore } from "../../store/canvasStore";
import { ActionButton } from "../ui/GlassPanel";

const Navbar = () => {
  const { undo, redo } = useCanvasStore();

  return (
    <header className="relative z-20 flex h-20 items-center justify-between border-b border-white/10 bg-slate-950/50 px-4 backdrop-blur-xl sm:px-6">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 shadow-[0_10px_30px_rgba(59,130,246,0.3)]">
          <PenTool size={20} />
        </div>

        <div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-50">Flam Canvas</h1>
          <p className="text-xs text-slate-400">Real-time collaboration workspace</p>
        </div>
      </div>

      <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-2 shadow-inner sm:flex">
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
          className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-200 transition-colors hover:bg-white/10"
        >
          <Settings size={18} />
        </motion.button>
      </div>
    </header>
  );
};

export default Navbar;