import { Handle, Position } from "reactflow";

const getNodeTitle = (type: string, data: any) => {
  switch (type) {
    case "start":
      return data?.title || "START";
    case "task":
      return data?.title || "TASK";
    case "approval":
      return data?.title || "APPROVAL";
    case "automated":
      return data?.title || "AUTOMATED";
    case "end":
      return data?.message || "END";
    default:
      return data?.label?.toUpperCase() || "NODE";
  }
};

const formatTaskDate = (value?: string) => {
  if (!value) {
    return "";
  }

  const [year, month, day] = value.split("-");
  if (!year || !month || !day) {
    return value;
  }

  return `${day}-${month}-${year}`;
};

const getNodeDetails = (type: string, data: any) => {
  switch (type) {
    case "task":
      return [
        data?.assignee ? `Assignee: ${data.assignee}` : "",
        data?.dueDate ? `Due: ${formatTaskDate(data.dueDate)}` : "",
      ].filter(Boolean);
    case "approval":
      return [data?.approverRole || ""].filter(Boolean);
    case "automated":
      return [data?.action || ""].filter(Boolean);
    case "end":
      return [data?.summary ? "Summary enabled" : ""].filter(Boolean);
    default:
      return [];
  }
};

export default function CustomNode({ data, type }: any) {
  const colors: Record<string, string> = {
    start: "#a5d6a7",
    task: "#90caf9",
    approval: "#ffe082",
    automated: "#ce93d8",
    end: "#ef9a9a",
  };

  const title = getNodeTitle(type, data);
  const details = getNodeDetails(type, data);

  return (
    <div
      style={{
        padding: 10,
        border: "1px solid #333",
        borderRadius: 8,
        background: colors[data.label] || "#eee",
        minWidth: 140,
        maxWidth: 180,
        textAlign: "center",
        position: "relative",
      }}
    >
      {type !== "start" && (
        <Handle type="target" position={Position.Top} />
      )}

      <div
        style={{
          fontWeight: 700,
          fontSize: 14,
          textTransform: "uppercase",
          wordBreak: "break-word",
        }}
      >
        {title}
      </div>

      {details.map((detail) => (
        <div
          key={detail}
          style={{
            marginTop: 4,
            fontSize: 11,
            color: "#334155",
            wordBreak: "break-word",
          }}
        >
          {detail}
        </div>
      ))}

      {type !== "end" && (
        <Handle type="source" position={Position.Bottom} />
      )}
    </div>
  );
}
