import Navbar from "../navbar/Navbar";
import Sidebar from "../sidebar/Sidebar";
import Toolbar from "../toolbar/Toolbar";
import Canvas from "../canvas/Canvas";
import CollaborationOverlay from "../canvas/CollaborationOverlay";

const Layout = () => {
  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-transparent text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.14),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(96,165,250,0.1),transparent_24%)]" />
      <Navbar />

      <div className="relative flex flex-1 overflow-hidden px-3 pb-3 pt-2 sm:px-4 lg:px-5">
        <div className="flex flex-1 overflow-hidden rounded-[24px] border border-white/10 bg-slate-950/30 shadow-[0_40px_120px_rgba(2,8,23,0.55)] backdrop-blur-2xl">
          <Sidebar />
          <Toolbar />
          <Canvas />
          <CollaborationOverlay />
        </div>
      </div>
    </div>
  );
};

export default Layout;