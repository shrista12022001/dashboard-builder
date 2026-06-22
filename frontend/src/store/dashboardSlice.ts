import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface Widget {
  id: string;
  type: string;
  data?: unknown;
}

export interface DashboardState {
  widgets: Widget[];
  layout: unknown[];
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  widgets: [],
  layout: [],
  loading: false,
  error: null,
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,

  reducers: {
    setWidgets: (
      state,
      action: PayloadAction<Widget[]>
    ) => {
      state.widgets = action.payload;
    },

    addWidget: (
      state,
      action: PayloadAction<Widget>
    ) => {
      state.widgets.push(action.payload);
    },

    removeWidget: (
      state,
      action: PayloadAction<string>
    ) => {
      state.widgets = state.widgets.filter(
        (widget) =>
          widget.id !== action.payload
      );
    },

    setLayout: (
      state,
      action: PayloadAction<unknown[]>
    ) => {
      state.layout = action.payload;
    },

    setLoading: (
      state,
      action: PayloadAction<boolean>
    ) => {
      state.loading = action.payload;
    },

    setError: (
      state,
      action: PayloadAction<string | null>
    ) => {
      state.error = action.payload;
    },
  },
});

export const {
  setWidgets,
  addWidget,
  removeWidget,
  setLayout,
  setLoading,
  setError,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;