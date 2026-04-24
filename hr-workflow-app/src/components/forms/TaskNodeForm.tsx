import KeyValueInput from "./KeyValueInput";
import { useWorkflowStore } from "../../store/workflowStore";

type KV = { key: string; value: string };

export default function TaskNodeForm({ node }: any) {
  const { updateNodeData } = useWorkflowStore();

  return (
    <div>
      <h3>Task Node</h3>

      <input
        placeholder="Title"
        value={node.data?.title || ""}
        onChange={(e) =>
          updateNodeData(node.id, { title: e.target.value })
        }
      />

      <input
        placeholder="Description"
        value={node.data?.description || ""}
        onChange={(e) =>
          updateNodeData(node.id, { description: e.target.value })
        }
      />

      <input
        placeholder="Assignee"
        value={node.data?.assignee || ""}
        onChange={(e) =>
          updateNodeData(node.id, { assignee: e.target.value })
        }
      />

      <input
        type="date"
        value={node.data?.dueDate || ""}
        onChange={(e) =>
          updateNodeData(node.id, { dueDate: e.target.value })
        }
      />

      <KeyValueInput
        value={node.data?.customFields || []}
        onChange={(value: KV[]) =>
          updateNodeData(node.id, { customFields: value })
        }
      />
    </div>
  );
}
