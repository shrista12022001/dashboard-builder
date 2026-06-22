import { describe, test, expect } from "vitest";
import registry from "../registry/widgetRegistry";

describe("Widget Registry", () => {
  test("contains bar widget", () => {
    expect(registry.bar).toBeDefined();
  });

  test("contains line widget", () => {
    expect(registry.line).toBeDefined();
  });

  test("contains treemap widget", () => {
    expect(registry.treemap).toBeDefined();
  });

  test("contains scatter widget", () => {
    expect(registry.scatter).toBeDefined();
  });
});