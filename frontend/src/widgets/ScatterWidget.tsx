import React from "react";
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface ScatterData {
  x: number;
  y: number;
}

interface Props {
  data: ScatterData[];
}

function ScatterWidget({ data }: Props) {
  return (
    <ResponsiveContainer
      width="100%"
      height={280}
    >
      <ScatterChart>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis
          type="number"
          dataKey="x"
          name="X Value"
        />

        <YAxis
          type="number"
          dataKey="y"
          name="Y Value"
        />

        <Tooltip />

        <Scatter data={data} />
      </ScatterChart>
    </ResponsiveContainer>
  );
}

export default React.memo(ScatterWidget);