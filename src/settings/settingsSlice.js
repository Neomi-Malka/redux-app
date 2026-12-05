import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  language: "he",
  theme: "light",
  fontSize: 16,
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    toggleLanguage: (state) => {
      state.language = state.language === "he" ? "en" : "he";
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
    changeFontSize: (state, action) => {
      state.fontSize = Math.min(30, Math.max(10, action.payload));
    },
    resetSettings: () => initialState,
  },
});

export const { toggleLanguage, toggleTheme, changeFontSize, resetSettings } =
  settingsSlice.actions;

export default settingsSlice.reducer;