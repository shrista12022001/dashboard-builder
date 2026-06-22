import React from "react";
import {
  ResponsiveContainer,
  Treemap,
  Tooltip,
} from "recharts";

interface TreeNode {
  name: string;
  value?: number;
  children?: TreeNode[];
}

interface Props {
  data: TreeNode;
}

function TreeMapWidget({ data }: Props) {
  return (
    <ResponsiveContainer
      width="100%"
      height={280}
    >
      <Treemap
        data={(data.children || []) as any}
        dataKey="value"
        aspectRatio={4 / 3}
      >
        <Tooltip />
      </Treemap>
    </ResponsiveContainer>
  );
}

export default React.memo(TreeMapWidget);