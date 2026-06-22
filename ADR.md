# Architectural Decision Record (ADR)

## ADR-001: State Management

### Decision

Redux Toolkit was selected for managing dashboard state.

### Reason

The dashboard contains shared global state including widget configurations, layout information, and data mappings. Redux Toolkit provides predictable state management and scalability.

---

## ADR-002: Charting Library

### Decision

Recharts was selected as the visualization library.

### Reason

Recharts provides reusable chart components, TypeScript compatibility, responsive layouts, and easy extensibility for future visualization types.

---

## ADR-003: Schema Validation

### Decision

Zod was selected for runtime validation.

### Reason

Different visualization types require different data structures. Zod ensures incoming data conforms to expected schemas before rendering.

---

## ADR-004: Widget Registry Pattern

### Decision

Widgets are managed through a registry-based architecture.

### Reason

New visualization types can be added without modifying dashboard shell logic, improving maintainability and scalability.
