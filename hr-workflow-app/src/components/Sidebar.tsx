import { useRef } from "react";

import { useWorkflowStore } from "../store/workflowStore";

export default function Sidebar() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { nodes, edges, setNodes, setEdges, setSelectedNode } =
    useWorkflowStore();

  const onDragStart = (event: React.DragEvent, type: string) => {
    event.dataTransfer.setData("application/reactflow", type);
    event.dataTransfer.effectAllowed = "move";
  };

  const handleExport = () => {
    const workflow = JSON.stringify({ nodes, edges }, null, 2);
    const blob = new Blob([workflow], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "hr-workflow.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImport = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);

      if (!Array.isArray(parsed.nodes) || !Array.isArray(parsed.edges)) {
        alert("Invalid workflow file");
        return;
      }

      setNodes(parsed.nodes);
      setEdges(parsed.edges);
      setSelectedNode(null);
    } catch {
      alert("Could not import workflow file");
    } finally {
      event.target.value = "";
    }
  };

  const workflowNodes = [
    { type: "start", color: "#a5d6a7" },
    { type: "task", color: "#90caf9" },
    { type: "approval", color: "#ffe082" },
    { type: "automated", color: "#ce93d8" },
    { type: "end", color: "#ef9a9a" },
  ];

  return (
    <div>
      <h3 style={{ marginBottom: 15 }}>Nodes</h3>

      {workflowNodes.map((node) => (
        <div
          key={node.type}
          draggable
          onDragStart={(event) => onDragStart(event, node.type)}
          style={{
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            background: node.color,
            cursor: "grab",
            textAlign: "center",
            textTransform: "capitalize",
            fontWeight: 500,
          }}
        >
          {node.type}
        </div>
      ))}

      <div style={{ marginTop: 20 }}>
        <button
          type="button"
          onClick={handleExport}
          style={{
            width: "100%",
            marginBottom: 8,
            padding: "10px",
            borderRadius: 8,
            border: "1px solid #cbd5e1",
            background: "#ffffff",
            cursor: "pointer",
          }}
        >
          Export JSON
        </button>

        <button
          type="button"
          onClick={handleImportClick}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: 8,
            border: "1px solid #cbd5e1",
            background: "#ffffff",
            cursor: "pointer",
          }}
        >
          Import JSON
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleImport}
          style={{ display: "none" }}
        />
      </div>
    </div>
  );
}
