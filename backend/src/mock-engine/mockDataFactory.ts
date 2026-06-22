export class MockDataFactory {
  static generate(type: string) {
    switch (type) {
      case "bar":
        return [
          { label: "Sales", value: 500 },
          { label: "Revenue", value: 700 },
          { label: "Profit", value: 300 }
        ];

      case "line":
        return [
          {
            timestamp: "2026-01-01",
            value: 100
          },
          {
            timestamp: "2026-02-01",
            value: 200
          },
          {
            timestamp: "2026-03-01",
            value: 350
          }
        ];

      case "treemap":
        return {
          name: "Company",
          children: [
            {
              name: "Engineering",
              value: 500
            },
            {
              name: "Marketing",
              value: 300
            }
          ]
        };

      case "scatter":
        return [
          {
            x: 20,
            y: 40
          },
          {
            x: 30,
            y: 60
          },
          {
            x: 40,
            y: 90
          }
        ];

      default:
        return [];
    }
  }
}