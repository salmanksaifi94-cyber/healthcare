import { createSlice } from "@reduxjs/toolkit";
import { setAuthToken } from "../../services/api";

const token = localStorage.getItem("authToken");
const storedUser = localStorage.getItem("authUser");
const user = storedUser ? JSON.parse(storedUser) : null;

if (token) {
  setAuthToken(token);
}

const initialState = {
  token,
  user,
  isAuthenticated: Boolean(token),
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authSuccess: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.error = null;

      localStorage.setItem("authToken", action.payload.token);
      localStorage.setItem("authUser", JSON.stringify(action.payload.user));
      setAuthToken(action.payload.token);
    },
    authFailure: (state, action) => {
      state.error = action.payload;
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;

      localStorage.removeItem("authToken");
      localStorage.removeItem("authUser");
      setAuthToken(null);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { authSuccess, authFailure, logout, clearError } =
  authSlice.actions;

export default authSlice.reducer;
