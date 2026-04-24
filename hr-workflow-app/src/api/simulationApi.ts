import type { Edge, Node } from "reactflow";

import { simulateWorkflowAPI } from "./workflowApi";

const hasCycleFromStart = (nodes: Node[], edges: Edge[]) => {
  const start = nodes.find((node) => node.type === "start");

  if (!start) {
    return false;
  }

  const adjacency = new Map<string, string[]>();

  for (const edge of edges) {
    const currentTargets = adjacency.get(edge.source) ?? [];
    currentTargets.push(edge.target);
    adjacency.set(edge.source, currentTargets);
  }

  const visiting = new Set<string>();
  const visited = new Set<string>();

  const walk = (nodeId: string): boolean => {
    if (visiting.has(nodeId)) {
      return true;
    }

    if (visited.has(nodeId)) {
      return false;
    }

    visiting.add(nodeId);

    for (const nextId of adjacency.get(nodeId) ?? []) {
      if (walk(nextId)) {
        return true;
      }
    }

    visiting.delete(nodeId);
    visited.add(nodeId);
    return false;
  };

  return walk(start.id);
};

export const validateWorkflow = (nodes: Node[], edges: Edge[]) => {
  const errors: string[] = [];
  const startNodes = nodes.filter((node) => node.type === "start");
  const endNodes = nodes.filter((node) => node.type === "end");
  const incomingCount = new Map<string, number>();
  const outgoingCount = new Map<string, number>();

  for (const edge of edges) {
    incomingCount.set(edge.target, (incomingCount.get(edge.target) ?? 0) + 1);
    outgoingCount.set(edge.source, (outgoingCount.get(edge.source) ?? 0) + 1);
  }

  if (startNodes.length !== 1) {
    errors.push("Workflow must contain exactly one Start node");
  }

  if (endNodes.length < 1) {
    errors.push("Workflow must contain at least one End node");
  }

  if (edges.length === 0) {
    errors.push("Connect nodes first");
  }

  for (const node of nodes) {
    const title = node.data?.title || node.data?.message || node.type;

    if (node.type === "start" && (incomingCount.get(node.id) ?? 0) > 0) {
      errors.push("Start node cannot have incoming connections");
    }

    if (node.type === "start" && (outgoingCount.get(node.id) ?? 0) !== 1) {
      errors.push("Start node must connect to exactly one next node");
    }

    if (node.type === "end" && (outgoingCount.get(node.id) ?? 0) > 0) {
      errors.push("End node cannot have outgoing connections");
    }

    if (node.type !== "start" && (incomingCount.get(node.id) ?? 0) === 0) {
      errors.push(`${title} is not connected from a previous node`);
    }

    if (node.type !== "end" && (outgoingCount.get(node.id) ?? 0) === 0) {
      errors.push(`${title} must connect to a next node`);
    }
  }

  if (hasCycleFromStart(nodes, edges)) {
    errors.push("Workflow contains a cycle");
  }

  return [...new Set(errors)];
};

export const simulateWorkflow = async (nodes: Node[], edges: Edge[]) => {
  return simulateWorkflowAPI({ nodes, edges });
};
