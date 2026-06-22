interface Props {
  widgets: React.ReactNode[];
}

export default function DashboardGrid({
  widgets,
}: Props) {
  return (
    <div className="dashboard-grid">
      {widgets.map((widget, index) => (
        <div
          key={index}
          className="grid-item"
        >
          {widget}
        </div>
      ))}
    </div>
  );
}