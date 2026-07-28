import Navbar from "../navbar/Navbar";
import Sidebar from "../sidebar/Sidebar";
import Toolbar from "../toolbar/Toolbar";
import Canvas from "../canvas/Canvas";
import CollaborationOverlay from "../canvas/CollaborationOverlay";

const Layout = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f8fafc] text-slate-900">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.08),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(15,23,42,0.04),transparent_28%)]" />

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-3 py-3 sm:px-4 lg:px-5 lg:py-4">
        <div className="flex flex-1 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_20px_70px_rgba(15,23,42,0.06)]">
          <Sidebar />

          <div className="relative flex flex-1 flex-col overflow-hidden">
            <Navbar />
            <div className="relative flex-1 overflow-hidden">
              <Toolbar />
              <Canvas />
              <CollaborationOverlay />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;