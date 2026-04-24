import { useWorkflowStore } from "../../store/workflowStore";

export default function EndNodeForm({ node }: any) {
  const { updateNodeData } = useWorkflowStore();

  return (
    <div>
      <h3>End Node</h3>

      <input
        placeholder="End Message"
        value={node.data?.message || ""}
        onChange={(e) =>
          updateNodeData(node.id, { message: e.target.value })
        }
      />

      <label>
        <input
          type="checkbox"
          checked={node.data?.summary || false}
          onChange={(e) =>
            updateNodeData(node.id, { summary: e.target.checked })
          }
        />
        Summary Flag
      </label>
    </div>
  );
}