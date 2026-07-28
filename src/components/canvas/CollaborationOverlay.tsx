import { useCanvasStore } from "../../store/canvasStore";

const CollaborationOverlay = () => {
  const { collaboration } = useCanvasStore();

  if (!collaboration.remoteUsers.length) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute right-4 top-4 z-40 rounded-2xl border border-slate-200 bg-white/90 px-3 py-2 text-sm text-slate-700 shadow-[0_12px_32px_rgba(15,23,42,0.08)] backdrop-blur">
      <div className="font-semibold text-slate-900">Live collaborators</div>
      <ul className="mt-2 space-y-1">
        {collaboration.remoteUsers.map((user) => (
          <li key={user.id} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: user.color }} />
            <span>{user.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CollaborationOverlay;
