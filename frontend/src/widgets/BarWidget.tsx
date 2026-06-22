import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface Props {
  data: {
    label: string;
    value: number;
  }[];
}

function BarWidget({ data }: Props) {
  return (
    <ResponsiveContainer
      width="100%"
      height={280}
    >
      <BarChart data={data}>
        <CartesianGrid
          strokeDasharray="3 3"
        />

        <XAxis dataKey="label" />

        <YAxis />

        <Tooltip />

        <Bar
          dataKey="value"
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default React.memo(BarWidget);