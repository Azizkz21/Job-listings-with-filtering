import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Position } from "../../types/types";

type PositionsState = {
  items: Position[];
};

const initialState: PositionsState = {
  items: [],
};

export const positionsSlice = createSlice({
  name: "positions",
  initialState,
  reducers: {
    addPositions: (state, action: PayloadAction<Position[]>) => {
      state.items = action.payload;
    },
  },
  selectors: {
    selectAllPositions: (state) => state.items,
    selectVisiblePositions: (state, filters: string[]) => {
      if (filters.length === 0) return state.items;
      return state.items.filter((pos) => {
        const posFilters: string[] = [
          pos.role,
          pos.level,
          ...pos.languages,
          ...pos.tools,
        ];
        return filters.every((filter) => posFilters.includes(filter));
      });
    },
  },
});

export const { addPositions } = positionsSlice.actions;
export const { selectAllPositions, selectVisiblePositions } =
  positionsSlice.selectors;

export default positionsSlice.reducer;
