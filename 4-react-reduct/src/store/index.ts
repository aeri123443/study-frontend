import { configureStore } from '@reduxjs/toolkit';
import boardReducer from './boardSlice';
import userReducer from './userSlice';

export const store = configureStore({
  reducer: {
    board: boardReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;