
import { createSlice } from '@reduxjs/toolkit';

const tokenKey = 'eventme_token';

function getInitialState() {
  const token = localStorage.getItem(tokenKey);
  const user = token ? JSON.parse(localStorage.getItem('eventme_user') || 'null') : null;
  return { token, user };
}

const authSlice = createSlice({
  name: 'auth',
  initialState: getInitialState(),
  reducers: {
    setCredentials(state, action) {
      const { token, user } = action.payload;
      state.token = token;
      state.user = user;
      if (token) localStorage.setItem(tokenKey, token);
      if (user) localStorage.setItem('eventme_user', JSON.stringify(user));
    },
    logout(state) {
      state.token = null;
      state.user = null;
      localStorage.removeItem(tokenKey);
      localStorage.removeItem('eventme_user');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;


