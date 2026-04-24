import { useState } from "react";
import { simulateWorkflow } from "../api/simulationApi";
import { useWorkflowStore } from "../store/workflowStore";

export const useSimulation = () => {
  const { nodes, edges } = useWorkflowStore();
  const [result, setResult] = useState<any>(null);

  const runSimulation = async () => {
    try {
      const res = await simulateWorkflow(nodes, edges);
      setResult(res);
    } catch (err) {
      console.error("Simulation failed:", err);
    }
  };

  return {
    result,
    runSimulation,
  };
};