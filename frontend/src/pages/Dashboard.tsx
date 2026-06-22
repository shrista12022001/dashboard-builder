import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import DashboardGrid from "../components/DashboardGrid";
import WidgetRenderer from "../components/WidgetRenderer";
import AddWidgetButton from "../components/AddWidgetButton";

import { setWidgets, removeWidget } from "../store/dashboardSlice";

import type { RootState } from "../store/store";

import { getWidgetData } from "../services/widgetService";

import "../styles/dashboard.css";

export default function Dashboard() {
  const dispatch = useDispatch();

  const widgets = useSelector(
    (state: RootState) => state.dashboard.widgets
  );

  useEffect(() => {
    Promise.all([
      getWidgetData("bar"),
      getWidgetData("line"),
      getWidgetData("treemap"),
      getWidgetData("scatter"),
    ]).then(
      ([bar, line, treemap, scatter]) => {
        dispatch(
          setWidgets([
            {
              id: "1",
              type: "bar",
              data: bar,
            },
            {
              id: "2",
              type: "line",
              data: line,
            },
            {
              id: "3",
              type: "treemap",
              data: treemap,
            },
            {
              id: "4",
              type: "scatter",
              data: scatter,
            },
          ])
        );
      }
    );
  }, [dispatch]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">

        <div>
          <h1 className="dashboard-title">
            Dashboard Builder
          </h1>

          <p className="dashboard-subtitle">
            Dynamic Analytics Platform
          </p>
        </div>

        <AddWidgetButton />
      </div>

      <DashboardGrid
 widgets={widgets.map((widget) => (
    <div
      key={widget.id}
      className="widget-wrapper"
      style={{
        position: "relative",
      }}
    >
      <button
        onClick={() =>
          dispatch(removeWidget(widget.id))
        }
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          zIndex: 100,
          border: "none",
       
          width: "30px",
          height: "30px",
          borderRadius: "50%",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        ✕
      </button>

      <WidgetRenderer widget={widget} />
          </div>
        ))}
      />
    </div>
  );
}