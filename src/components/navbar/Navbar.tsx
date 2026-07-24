import { motion } from "framer-motion";
import {
  Undo2,
  Redo2,
  Share2,
  Download,
  Settings,
  PenTool,
} from "lucide-react";

const Navbar = () => {
  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6">

      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <PenTool size={20} />
        </div>

        <div>
          <h1 className="font-bold text-lg">Flam Canvas</h1>
          <p className="text-xs text-slate-400">
            Real-Time Collaboration
          </p>
        </div>
      </div>

      {/* Center Buttons */}
      <div className="flex gap-3">

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="bg-slate-800 p-2 rounded-lg"
        >
          <Undo2 size={18} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="bg-slate-800 p-2 rounded-lg"
        >
          <Redo2 size={18} />
        </motion.button>

      </div>

      {/* Right Buttons */}
      <div className="flex gap-3">

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800"
        >
          <Share2 size={18} />
          Share
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600"
        >
          <Download size={18} />
          Export
        </motion.button>

        <motion.button
          whileHover={{ rotate: 90 }}
          className="bg-slate-800 p-2 rounded-lg"
        >
          <Settings size={18} />
        </motion.button>

      </div>

    </header>
  );
};

export default Navbar;