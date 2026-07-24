const Canvas = () => {
  return (
    <main className="flex-1 relative overflow-hidden bg-slate-950">

      {/* Infinite Grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px",
        }}
      />

      {/* Center Text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold">
            Flam Canvas
          </h1>

          <p className="text-slate-400 mt-3">
            Infinite Drawing Workspace
          </p>
        </div>
      </div>

    </main>
  );
};

export default Canvas;