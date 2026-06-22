import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface Props {
  data: {
    timestamp: string;
    value: number;
  }[];
}

function LineWidget({ data }: Props) {
  return (
    <ResponsiveContainer
      width="100%"
      height={280}
    >
      <LineChart data={data}>
        <CartesianGrid
          strokeDasharray="3 3"
        />

        <XAxis dataKey="timestamp" />

        <YAxis />

        <Tooltip />

        <Line
          type="monotone"
          dataKey="value"
          strokeWidth={3}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default React.memo(LineWidget);