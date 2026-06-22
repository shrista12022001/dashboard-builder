import {
LineChart,
Line,
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer,
ScatterChart,
Scatter,
PieChart,
Pie,
Cell,
Treemap
} from "recharts";

type Props={
widget:any;
};

const COLORS=[
"#06b6d4",
"#3b82f6",
"#8b5cf6",
"#ec4899"
];

export default function WidgetRenderer({widget}:Props){

if(!widget)return null;

return(
<div className="widget-card">

<h3 className="widget-title">
{widget.title}
</h3>

{widget.type==="line"&&(
<ResponsiveContainer width="100%" height={300}>
<LineChart data={widget.data}>
<XAxis
dataKey="timestamp"
stroke="#94a3b8"
/>
<YAxis stroke="#94a3b8"/>
<Tooltip/>
<Line
type="monotone"
dataKey="value"
stroke="#22d3ee"
strokeWidth={4}
dot={{r:5}}
/>
</LineChart>
</ResponsiveContainer>
)}

{widget.type==="bar"&&(
<ResponsiveContainer width="100%" height={300}>
<BarChart data={widget.data}>
<XAxis
dataKey="label"
stroke="#94a3b8"
/>
<YAxis stroke="#94a3b8"/>
<Tooltip/>
<Bar
dataKey="value"
fill="#7c3aed"
radius={[10,10,0,0]}
/>
</BarChart>
</ResponsiveContainer>
)}

{widget.type==="scatter"&&(
<ResponsiveContainer width="100%" height={300}>
<ScatterChart>
<XAxis
dataKey="x"
stroke="#94a3b8"
/>
<YAxis
dataKey="y"
stroke="#94a3b8"
/>
<Tooltip/>
<Scatter
data={widget.data}
fill="#22d3ee"
/>
</ScatterChart>
</ResponsiveContainer>
)}

{widget.type==="pie"&&(
<ResponsiveContainer width="100%" height={300}>
<PieChart>
<Pie
data={widget.data}
dataKey="value"
nameKey="name"
outerRadius={100}
>
{widget.data.map((_:any,index:number)=>(
<Cell
key={index}
fill={
COLORS[
index%COLORS.length
]
}
/>
))}
</Pie>
<Tooltip/>
</PieChart>
</ResponsiveContainer>
)}

{widget.type==="treemap"&&(
<ResponsiveContainer width="100%" height={320}>
<Treemap
data={widget.data.children}
dataKey="value"
nameKey="name"
stroke="#fff"
fill="#6366f1"
/>
</ResponsiveContainer>
)}

</div>
);
}