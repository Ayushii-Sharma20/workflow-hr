import type { Edge, Node } from "reactflow";

type AutomationAction = {
  id: string;
  label: string;
  params: string[];
};

type WorkflowPayload = {
  nodes: Node[];
  edges: Edge[];
};

const getStepLabel = (node: Node) => {
  switch (node.type) {
    case "start":
      return `Start: ${node.data?.title || "Start"}`;
    case "task":
      return `Task: ${node.data?.title || "Task"} | ${node.data?.assignee || "Unassigned"}`;
    case "approval":
      return `Approval: ${node.data?.approverRole || "Manager"}`;
    case "automated":
      return `Automated: ${node.data?.action || "Action"}`;
    case "end":
      return `End: ${node.data?.message || "Done"}`;
    default:
      return `Node: ${node.data?.title || node.type || "Unknown"}`;
  }
};

export const getAutomations = async (): Promise<AutomationAction[]> => {
  return Promise.resolve([
    { id: "send_email", label: "Send Email", params: ["to", "subject"] },
    {
      id: "generate_doc",
      label: "Generate Document",
      params: ["template", "recipient"],
    },
  ]);
};

export const simulateWorkflowAPI = async (workflow: WorkflowPayload) => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const steps: string[] = [];
  const nodeMap = new Map(workflow.nodes.map((node) => [node.id, node]));
  const outgoingEdges = new Map<string, Edge[]>();
  const start = workflow.nodes.find((node) => node.type === "start");

  for (const edge of workflow.edges) {
    const currentEdges = outgoingEdges.get(edge.source) ?? [];
    currentEdges.push(edge);
    outgoingEdges.set(edge.source, currentEdges);
  }

  if (!start) {
    return { steps: ["No Start Node"] };
  }

  const visited = new Set<string>();
  const activePath = new Set<string>();

  const traverse = (node: Node) => {
    if (activePath.has(node.id)) {
      steps.push(`Cycle detected at ${node.data?.title || node.type || "node"}`);
      return;
    }

    if (visited.has(node.id)) {
      return;
    }

    visited.add(node.id);
    activePath.add(node.id);
    steps.push(getStepLabel(node));

    const nextEdges = outgoingEdges.get(node.id) ?? [];

    if (nextEdges.length === 0) {
      if (node.type !== "end") {
        steps.push("No outgoing connection");
      }
      activePath.delete(node.id);
      return;
    }

    for (const edge of nextEdges) {
      const nextNode = nodeMap.get(edge.target);

      if (!nextNode) {
        steps.push("Connection points to a missing node");
        continue;
      }

      traverse(nextNode);
    }

    activePath.delete(node.id);
  };

  traverse(start);

  return { steps };
};
