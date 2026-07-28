import { Layers3, Sparkles } from "lucide-react";
import { useCanvasStore } from "../../store/canvasStore";
import { GlassPanel } from "../ui/GlassPanel";

const Sidebar = () => {
  const { shapes, activeTool, collaboration } = useCanvasStore();

  return (
    <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-slate-50/70 p-4 lg:flex">
      <GlassPanel className="flex w-full flex-col gap-4 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-slate-500">Workspace</p>
            <h2 className="text-lg font-semibold text-slate-900">Board overview</h2>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB]">
            <Layers3 size={18} />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <Sparkles size={16} className="text-[#2563EB]" />
            Canvas overview
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Create, refine, and manage your board with the same tools and interactions as before.
          </p>
        </div>

        <div className="grid gap-2 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Shapes</span>
            <span className="font-semibold text-slate-900">{shapes.length}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Tool</span>
            <span className="font-semibold text-slate-900">{activeTool}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Collaboration</span>
            <span className={`font-semibold ${collaboration.isConnected ? "text-[#16A34A]" : "text-slate-700"}`}>
              {collaboration.isConnected ? "Live" : "Standby"}
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/80 p-5 text-center">
          <p className="text-sm font-medium text-slate-800">{shapes.length ? "Board is ready" : "Start drawing"}</p>
          <p className="mt-2 text-sm text-slate-600">Draw or select shapes to populate the canvas.</p>
        </div>
      </GlassPanel>
    </aside>
  );
};

export default Sidebar;