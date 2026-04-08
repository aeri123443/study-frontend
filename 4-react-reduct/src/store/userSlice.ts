import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { UserState } from '../types/board';

interface AuthState {
  user: UserState | null;
}

const initialState: AuthState = {
  user: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserState>) => {
      state.user = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;