import { Layers3, Sparkles } from "lucide-react";
import { GlassPanel } from "../ui/GlassPanel";

const Sidebar = () => {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-white/10 p-4 lg:flex">
      <GlassPanel className="flex w-full flex-col gap-4 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">Workspace</p>
            <h2 className="text-lg font-semibold text-slate-50">Layers</h2>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300">
            <Layers3 size={18} />
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-4">
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Sparkles size={16} className="text-blue-300" />
            Canvas overview
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Create, refine, and manage your board with the same tools and interactions as before.
          </p>
        </div>

        <div className="rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-5 text-center">
          <p className="text-sm font-medium text-slate-200">No layers yet</p>
          <p className="mt-2 text-sm text-slate-400">Draw or select shapes to populate the canvas.</p>
        </div>
      </GlassPanel>
    </aside>
  );
};

export default Sidebar;