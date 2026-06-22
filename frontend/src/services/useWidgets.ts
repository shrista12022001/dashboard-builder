import { useQuery } from "@tanstack/react-query";

import { getWidgetData } from "./widgetService";

export const useBarData = () =>
  useQuery({
    queryKey: ["bar"],
    queryFn: () => getWidgetData("bar"),
  });

export const useLineData = () =>
  useQuery({
    queryKey: ["line"],
    queryFn: () => getWidgetData("line"),
  });

export const useTreemapData = () =>
  useQuery({
    queryKey: ["treemap"],
    queryFn: () => getWidgetData("treemap"),
  });

export const useScatterData = () =>
  useQuery({
    queryKey: ["scatter"],
    queryFn: () => getWidgetData("scatter"),
  });