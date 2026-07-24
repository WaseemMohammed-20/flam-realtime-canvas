import Navbar from "../navbar/Navbar";
import Sidebar from "../sidebar/Sidebar";
import Toolbar from "../toolbar/Toolbar";
import Canvas from "../canvas/Canvas";

const Layout = () => {
  return (
    <div className="relative h-screen bg-slate-950 text-white flex flex-col">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <Toolbar />
        <Canvas />
      </div>
    </div>
  );
};

export default Layout;