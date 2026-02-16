import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

type FiltersState = string[];

const initialState: FiltersState = [];

export const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    addFilter: (state, action: PayloadAction<string>) => {
      if (!state.includes(action.payload)) {
        state.push(action.payload);
      }
    },
    removeFilter: (state, action: PayloadAction<string>) => {
      return state.filter((item) => item !== action.payload);
    },
    clearFilters: () => {
      return [];
    },
  },
  selectors: {
    selectFilters: (state) => state,
  },
});

export const { addFilter, removeFilter, clearFilters } = filtersSlice.actions;
export const { selectFilters } = filtersSlice.selectors;

export default filtersSlice.reducer;
