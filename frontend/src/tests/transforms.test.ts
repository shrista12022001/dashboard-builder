import { describe, test, expect } from "vitest";

describe("Data Transform", () => {
  test("bar data structure", () => {
    const data = [
      {
        label: "Sales",
        value: 100,
      },
    ];

    expect(data[0].label).toBe("Sales");
    expect(data[0].value).toBe(100);
  });
});