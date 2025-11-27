import { createSlice } from '@reduxjs/toolkit';

interface ThemeState {
  darkMode: boolean;
  rtlMode: boolean;
}

const initialState: ThemeState = {
  darkMode: false,
  rtlMode: false,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
    toggleRTL: (state) => {
      state.rtlMode = !state.rtlMode;
    },
  },
});

export const { toggleDarkMode, toggleRTL } = themeSlice.actions;
export default themeSlice.reducer;
