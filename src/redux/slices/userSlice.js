import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  name: 'Sarah Johnson',
  initials: 'SJ',
  role: 'Patient',
  notifications: 2,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateUser: (state, action) => {
      return { ...state, ...action.payload };
    },
    clearNotifications: (state) => {
      state.notifications = 0;
    },
    addNotification: (state) => {
      state.notifications += 1;
    },
  },
});

export const { updateUser, clearNotifications, addNotification } = userSlice.actions;
export default userSlice.reducer;

