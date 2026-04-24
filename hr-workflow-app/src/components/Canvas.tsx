import ReactFlow, {
  Background,
  Controls,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  useReactFlow,
} from "reactflow";
import type {
  Connection,
  Edge,
  EdgeChange,
  Node,
  NodeChange,
} from "reactflow";
import "reactflow/dist/style.css";

import { useWorkflowStore } from "../store/workflowStore";
import CustomNode from "../nodes/CustomNode";

const nodeTypes = {
  start: CustomNode,
  task: CustomNode,
  approval: CustomNode,
  automated: CustomNode,
  end: CustomNode,
};

export default function Canvas() {
  const { screenToFlowPosition } = useReactFlow();

  const { nodes, edges, setNodes, setEdges, setSelectedNode } =
    useWorkflowStore();

  const getConnectionError = (connection: Connection | Edge) => {
    const sourceNode = nodes.find((node) => node.id === connection.source);
    const targetNode = nodes.find((node) => node.id === connection.target);

    if (!sourceNode || !targetNode) {
      return "Invalid connection";
    }

    if (sourceNode.id === targetNode.id) {
      return "A node cannot connect to itself";
    }

    if (targetNode.type === "start") {
      return "Start node cannot have incoming connections";
    }

    if (sourceNode.type === "end") {
      return "End node cannot have outgoing connections";
    }

    if (
      edges.some(
        (edge) =>
          edge.source === connection.source && edge.target === connection.target
      )
    ) {
      return "These nodes are already connected";
    }

    if (
      sourceNode.type === "start" &&
      edges.some((edge) => edge.source === sourceNode.id)
    ) {
      return "Start node can connect to only one next node";
    }

    return null;
  };

  const isValidConnection = (connection: Connection) =>
    !getConnectionError(connection);

  const onDrop = (event: React.DragEvent) => {
    event.preventDefault();

    const type = event.dataTransfer.getData("application/reactflow");
    if (!type) return;

    const position = screenToFlowPosition({
      x: event.clientX,
      y: event.clientY,
    });

    const newNode = {
      id: Date.now().toString(),
      type,
      position,
      data: {
        label: type,
        title: type.toUpperCase(),
      },
    };

    setNodes((nds) => [...nds, newNode]);
  };

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        
        snapToGrid
        snapGrid={[15, 15]}

        onNodesChange={(changes: NodeChange[]) =>
          setNodes((nds) => applyNodeChanges(changes, nds))
        }

        onEdgesChange={(changes: EdgeChange[]) =>
          setEdges((eds) => applyEdgeChanges(changes, eds))
        }

        isValidConnection={isValidConnection}

        onConnect={(params: Connection) => {
          const error = getConnectionError(params);

          if (error) {
            alert(error);
            return;
          }

          setEdges((eds) => addEdge(params, eds));
        }}

        onNodesDelete={(deleted: Node[]) => {
          setNodes((nds) =>
            nds.filter((n) => !deleted.some((d) => d.id === n.id))
          );
        }}

        onEdgesDelete={(deleted: Edge[]) => {
          setEdges((eds) =>
            eds.filter((e) => !deleted.some((d) => d.id === e.id))
          );
        }}

        onNodeClick={(_: React.MouseEvent, node: Node) => setSelectedNode(node)}

        onDrop={onDrop}

        onDragOver={(event: React.DragEvent) => {
          event.preventDefault();
          event.dataTransfer.dropEffect = "move";
        }}

        onKeyDown={(e: React.KeyboardEvent) => {
          if (e.key === "Delete") {
            setNodes((nds) => nds.filter((n) => !n.selected));
            setEdges((eds) => eds.filter((e) => !e.selected));
          }
        }}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
