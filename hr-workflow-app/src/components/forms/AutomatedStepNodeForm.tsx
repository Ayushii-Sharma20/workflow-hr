import { useEffect, useState } from "react";

import { getAutomations } from "../../api/workflowApi";
import { useWorkflowStore } from "../../store/workflowStore";

export default function AutomatedStepNodeForm({ node }: any) {
  const { updateNodeData } = useWorkflowStore();
  const [actions, setActions] = useState<any[]>([]);

  useEffect(() => {
    getAutomations().then((data) => {
      setActions(data);
    });
  }, []);

  const selected =
    actions.find((action) => action.id === node.data?.action) || null;

  return (
    <div style={{ padding: 10 }}>
      <h3>Automated Node</h3>

      <div>
        <label>Title</label>
        <input
          style={{ width: "100%", marginBottom: 12 }}
          value={node.data?.title || ""}
          onChange={(e) =>
            updateNodeData(node.id, { title: e.target.value })
          }
        />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ display: "block", marginBottom: 8 }}>Action</label>

        {actions.map((action) => (
          <label
            key={action.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 8,
              cursor: "pointer",
            }}
          >
            <input
              type="radio"
              name={`automation-action-${node.id}`}
              value={action.id}
              checked={node.data?.action === action.id}
              onChange={(e) =>
                updateNodeData(node.id, { action: e.target.value })
              }
            />
            <span>{action.label}</span>
          </label>
        ))}
      </div>

      {selected &&
        selected.params.map((param: string) => (
          <div key={param}>
            <label>{param}</label>
            <input
              style={{ width: "100%", marginBottom: 8 }}
              value={node.data?.[param] || ""}
              onChange={(e) =>
                updateNodeData(node.id, {
                  [param]: e.target.value,
                })
              }
            />
          </div>
        ))}
    </div>
  );
}
