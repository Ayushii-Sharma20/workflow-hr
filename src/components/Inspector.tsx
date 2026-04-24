import { useWorkflowStore } from "../store/workflowStore";

import ApprovalNodeForm from "./forms/ApprovalNodeForm";
import AutomatedStepNodeForm from "./forms/AutomatedStepNodeForm";
import EndNodeForm from "./forms/EndNodeForm";
import StartNodeForm from "./forms/StartNodeForm";
import TaskNodeForm from "./forms/TaskNodeForm";

export default function Inspector() {
  const selectedNodeId = useWorkflowStore((state) => state.selectedNode?.id);
  const node = useWorkflowStore((state) =>
    selectedNodeId
      ? state.nodes.find((item) => item.id === selectedNodeId) ?? null
      : null
  );

  if (!node) return <div>Select a node</div>;

  switch (node.type) {
    case "start":
      return <StartNodeForm node={node} />;
    case "task":
      return <TaskNodeForm node={node} />;
    case "approval":
      return <ApprovalNodeForm node={node} />;
    case "automated":
      return <AutomatedStepNodeForm node={node} />;
    case "end":
      return <EndNodeForm node={node} />;
    default:
      return null;
  }
}
