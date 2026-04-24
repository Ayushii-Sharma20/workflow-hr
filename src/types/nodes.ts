export type NodeType =
  | "start"
  | "task"
  | "approval"
  | "automated"
  | "end";

export interface BaseNodeData {
  id: string;
  label: string;
  type: NodeType;
}

export interface WorkflowNode {
  id: string;
  type: NodeType;
  data: BaseNodeData;
}