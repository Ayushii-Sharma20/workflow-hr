import { useWorkflowStore } from "../../store/workflowStore";

export default function StartNodeForm({ node }: any) {
  const { updateNodeData } = useWorkflowStore();

  return (
    <div>
      <h3>Start Node</h3>

      <input
        placeholder="Start Title"
        value={node.data?.title || ""}
        onChange={(e) =>
          updateNodeData(node.id, { title: e.target.value })
        }
      />

      {/* Metadata (simple key-value as JSON string to avoid overengineering) */}
      <textarea
        placeholder='Metadata (e.g. {"dept":"HR"})'
        value={JSON.stringify(node.data?.metadata || {})}
        onChange={(e) =>
          updateNodeData(node.id, {
            metadata: JSON.parse(e.target.value || "{}"),
          })
        }
      />
    </div>
  );
}