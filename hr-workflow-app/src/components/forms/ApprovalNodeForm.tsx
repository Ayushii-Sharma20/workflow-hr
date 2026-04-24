import { useWorkflowStore } from "../../store/workflowStore";

export default function ApprovalNodeForm({ node }: any) {
  const { updateNodeData } = useWorkflowStore();

  return (
    <div>
      <h3>Approval Node</h3>

      <input
        placeholder="Title"
        value={node.data?.title || ""}
        onChange={(e) =>
          updateNodeData(node.id, { title: e.target.value })
        }
      />

      <input
        placeholder="Approver Role (Manager / HRBP / Director)"
        value={node.data?.approverRole || ""}
        onChange={(e) =>
          updateNodeData(node.id, { approverRole: e.target.value })
        }
      />

      <input
        type="number"
        placeholder="Auto-approve threshold"
        value={node.data?.autoApprove || ""}
        onChange={(e) =>
          updateNodeData(node.id, {
            autoApprove: Number(e.target.value),
          })
        }
      />
    </div>
  );
}