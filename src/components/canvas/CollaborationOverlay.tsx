import { useCanvasStore } from "../../store/canvasStore";

const CollaborationOverlay = () => {
  const { collaboration } = useCanvasStore();

  if (!collaboration.remoteUsers.length) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute right-6 top-24 z-40 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-2 text-sm text-slate-200">
      <div className="font-semibold">Live collaborators</div>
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
