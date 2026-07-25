import Home from "./pages/Home";
import CanvasProvider from "./canvas/CanvasProvider";

function App() {
  return (
    <CanvasProvider>
      <Home />
    </CanvasProvider>
  );
}

export default App;