import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Theme = "theme1" | "theme2" | "theme3";

interface ThemeState {
  current: Theme;
}

const initialState: ThemeState = {
  current: "theme1",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setTheme(state: ThemeState, action: PayloadAction<Theme>) {
      state.current = action.payload;
    },
  },
});

export const { setTheme } = themeSlice.actions;
export default themeSlice.reducer;
