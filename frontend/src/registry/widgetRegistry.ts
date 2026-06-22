import BarWidget from "../widgets/BarWidget";
import LineWidget from "../widgets/LineWidget";
import ScatterWidget from "../widgets/ScatterWidget";
import TreeMapWidget from "../widgets/TreeMapWidget";

const registry = {
  bar: BarWidget,
  line: LineWidget,
  scatter: ScatterWidget,
  treemap: TreeMapWidget
};

export default registry;