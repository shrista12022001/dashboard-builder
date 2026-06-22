import { z } from "zod";

export const BarSchema = z.array(
  z.object({
    label: z.string(),
    value: z.number()
  })
);

export const LineSchema = z.array(
  z.object({
    timestamp: z.string(),
    value: z.number()
  })
);

export const ScatterSchema = z.array(
  z.object({
    x: z.number(),
    y: z.number()
  })
);

export const TreeMapSchema = z.object({
  name: z.string(),
  children: z.array(
    z.object({
      name: z.string(),
      value: z.number()
    })
  )
});