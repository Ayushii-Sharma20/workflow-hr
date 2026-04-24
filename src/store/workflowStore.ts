import { create } from "zustand";
import type { Edge, Node } from "reactflow";

interface WorkflowState {
  nodes: Node[];
  edges: Edge[];
  selectedNode: Node | null;
  setNodes: (nodes: Node[] | ((nds: Node[]) => Node[])) => void;
  setEdges: (edges: Edge[] | ((eds: Edge[]) => Edge[])) => void;
  setSelectedNode: (node: Node | null) => void;
  updateNodeData: (id: string, data: any) => void;
}

export const useWorkflowStore = create<WorkflowState>((set) => ({
  nodes: [],
  edges: [],
  selectedNode: null,

  setNodes: (nodes) =>
    set((state) => {
      const nextNodes =
        typeof nodes === "function" ? nodes(state.nodes) : nodes;

      return {
        nodes: nextNodes,
        selectedNode: state.selectedNode
          ? nextNodes.find((node) => node.id === state.selectedNode?.id) ?? null
          : null,
      };
    }),

  setEdges: (edges) =>
    set((state) => ({
      edges: typeof edges === "function" ? edges(state.edges) : edges,
    })),

  setSelectedNode: (node) => set({ selectedNode: node }),

  updateNodeData: (id, data) =>
    set((state) => {
      const nextNodes = state.nodes.map((node) =>
        node.id === id
          ? {
              ...node,
              data: {
                ...node.data,
                ...data,
              },
            }
          : node
      );

      return {
        nodes: nextNodes,
        selectedNode: nextNodes.find((node) => node.id === id) ?? null,
      };
    }),
}));
