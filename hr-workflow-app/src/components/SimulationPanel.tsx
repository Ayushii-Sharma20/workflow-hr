import { useState } from "react";

import { simulateWorkflow, validateWorkflow } from "../api/simulationApi";
import { useWorkflowStore } from "../store/workflowStore";

export default function SimulationPanel() {
  const { nodes, edges } = useWorkflowStore();
  const [logs, setLogs] = useState<string[]>([]);

  const serializedWorkflow = JSON.stringify({ nodes, edges }, null, 2);

  const runSimulation = async () => {
    const errors = validateWorkflow(nodes, edges);

    if (errors.length > 0) {
      alert(errors.join("\n"));
      return;
    }

    const result = await simulateWorkflow(nodes, edges);
    setLogs(result.steps);
  };

  return (
    <div>
      <h3>Simulation</h3>
      <p>Nodes count: {nodes.length}</p>

      <div style={{ marginBottom: 10 }}>
        <button onClick={runSimulation}>Run</button>
      </div>

      <details style={{ marginBottom: 12 }}>
        <summary style={{ cursor: "pointer" }}>Workflow JSON</summary>
        <pre
          style={{
            marginTop: 8,
            padding: 8,
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: 8,
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            fontSize: 12,
          }}
        >
          {serializedWorkflow}
        </pre>
      </details>

      <div>
        {logs.map((log, index) => (
          <div key={index}>
            {index + 1}. {log}
          </div>
        ))}
      </div>
    </div>
  );
}
