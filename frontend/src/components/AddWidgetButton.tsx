import { useDispatch } from "react-redux";

import { addWidget } from "../store/dashboardSlice";

export default function AddWidgetButton() {
  const dispatch = useDispatch();

  const handleAddWidget = (
    type: string
  ) => {
    if (!type) return;

    let data: any;

    switch (type) {
      case "bar":
        data = [
          { label: "Apr", value: 220 },
          { label: "May", value: 170 },
          { label: "Jun", value: 250 },
          { label: "Jul", value: 320 },
        ];
        break;

      case "line":
        data = [
          {
            timestamp: "2026-04",
            value: 180,
          },
          {
            timestamp: "2026-05",
            value: 220,
          },
          {
            timestamp: "2026-06",
            value: 280,
          },
          {
            timestamp: "2026-07",
            value: 340,
          },
        ];
        break;

      case "scatter":
        data = [
          { x: 10, y: 25 },
          { x: 20, y: 40 },
          { x: 30, y: 32 },
          { x: 45, y: 60 },
        ];
        break;

case "treemap":
data = [
  {
    name:"Mobile",
    value:400
  },
  {
    name:"Desktop",
    value:300
  },
  {
    name:"Tablet",
    value:200
  },
  {
    name:"Laptop",
    value:250
  }
];
break;

      default:
        return;
    }

    dispatch(
      addWidget({
        id: Date.now().toString(),
        type,
        data,
      })
    );
  };

  return (
    <div className="widget-selector">

      <select
        defaultValue=""
        onChange={(e) => {
          handleAddWidget(
            e.target.value
          );

          e.target.value = "";
        }}
      >
        <option value="">
          Add Widget
        </option>

        <option value="bar">
          Bar Chart
        </option>

        <option value="line">
          Line Chart
        </option>

        <option value="scatter">
          Scatter Plot
        </option>

        <option value="treemap">
          Treemap
        </option>
      </select>
    </div>
  );
}