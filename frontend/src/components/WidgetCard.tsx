import ErrorBoundary from "./ErrorBoundary";
import WidgetRenderer from "./WidgetRenderer";

interface Props {
  title: string;
  type: string;
  data: any;
  onRemove: () => void;
}

export default function WidgetCard({
  title,
  type,
  data,
  onRemove,
}: Props) {
  return (
    <div
      style={{
        position: "relative",
        border: "1px solid #ddd",
        padding: "10px",
        borderRadius: "8px",
        background: "#fff",
      }}
    >
      <button
        onClick={onRemove}
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          border: "none",
         
          width: "28px",
          height: "28px",
          borderRadius: "50%",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        ✕
      </button>

      <h3>{title}</h3>

      <ErrorBoundary>
        <WidgetRenderer
          type={type}
          data={data}
        />
      </ErrorBoundary>
    </div>
  );
}