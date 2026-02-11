import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    authModalOpen: false,
    authMode: "login",
  },
  reducers: {
    openAuthModal: (state, action) => {
      state.authModalOpen = true;
      state.authMode = action.payload || "login";
    },
    closedAuthModal: (state, action) => {
      state.authModalOpen = false;
      state.authMode = "login";
    },
    switchAuthMode: (state, action) => {
      state.authMode = action.payload;
    },
  },
});

export const { openAuthModal, closedAuthModal, switchAuthMode } =
  uiSlice.actions;

export default uiSlice.reducer;
