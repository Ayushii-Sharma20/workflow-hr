import Sidebar from "./components/Sidebar";
import Canvas from "./components/Canvas";
import Inspector from "./components/Inspector";
import SimulationPanel from "./components/SimulationPanel";
import { ReactFlowProvider } from "reactflow";

function App() {
  return (
    <ReactFlowProvider>
      <div
        style={{
          display: "flex",
          height: "100vh",
          fontFamily: "Arial, sans-serif",
        }}
      >
        {/* LEFT SIDEBAR */}
        <div
          style={{
            width: 220,
            background: "#f8fafc",
            borderRight: "1px solid #e5e7eb",
            padding: 16,
          }}
        >
          <Sidebar />
        </div>

        {/* CENTER*/}
        <div
          style={{
            flex: 1,
            background: "#f1f5f9",
          }}
        >
          <Canvas />
        </div>

        {/* RIGHT PANEL */}
        <div
          style={{
            width: 300,
            background: "#ffffff",
            borderLeft: "1px solid #e5e7eb",
            display: "flex",
            flexDirection: "column",
          }}
        >
          
          <div
            style={{
              padding: 16,
              borderBottom: "1px solid #eee",
            }}
          >
            <Inspector />
          </div>

         
          <div
            style={{
              padding: 16,
              flex: 1,
              overflowY: "auto",
            }}
          >
            <SimulationPanel />
          </div>
        </div>
      </div>
    </ReactFlowProvider>
  );
}

export default App;