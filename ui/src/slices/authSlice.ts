import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define the initial state and types
interface AuthState {
  isAuthenticated: boolean;
  user: { name: string; email: string } | null;
  ethereumWalletAddress: string | null; // Add ethereum wallet address
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  ethereumWalletAddress: null, // Initialize wallet address as null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(
      state,
      action: PayloadAction<{ name: string; email: string; ethereumWalletAddress: string }>
    ) {
      state.isAuthenticated = true;
      state.user = action.payload;
      state.ethereumWalletAddress = action.payload.ethereumWalletAddress;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.user = null;
      state.ethereumWalletAddress = null; // Reset wallet address on logout
    },
  },
});

// Export actions
export const { login, logout } = authSlice.actions;

// Export reducer
export default authSlice.reducer;
