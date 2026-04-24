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
          height: "100vh",
          fontFamily: "Arial, sans-serif",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            padding: "16px 24px",
            borderBottom: "1px solid #e5e7eb",
            background: "#ffffff",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: 28,
              fontWeight: 700,
              color: "#1e293b",
            }}
          >
            HR Workflow
          </h1>
        </div>

        <div
          style={{
            display: "flex",
            flex: 1,
            minHeight: 0,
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

        {/* CENTER CANVAS */}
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
          {/* Inspector */}
          <div
            style={{
              padding: 16,
              borderBottom: "1px solid #eee",
            }}
          >
            <Inspector />
          </div>

          {/* Simulation */}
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
      </div>
    </ReactFlowProvider>
  );
}

export default App;
