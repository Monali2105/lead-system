import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const res = await api.post('/login', credentials);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Login failed');
  }
});


export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      await api.post('/logout');
    } catch (err) {
      return;
    }

    localStorage.removeItem('token');
    localStorage.removeItem('user');

    return true;
  }
);


const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
    loading: false,
    error: null,
  },
  // reducers: {
  //   logout: (state) => {
  //     state.user = null;
  //     state.token = null;
  //     localStorage.removeItem('token');
  //     localStorage.removeItem('user');
  //     api.post('/logout').catch(() => {});
  //   },
  //   setUser: (state, action) => {
  //     state.user = action.payload;
  //     localStorage.setItem('user', JSON.stringify(action.payload));
  //   },
  //   clearError: (state) => { state.error = null; },
  // },
  // extraReducers: (builder) => {
  //   builder
  //     .addCase(loginUser.pending, (state) => { state.loading = true; state.error = null; })
  //     .addCase(loginUser.fulfilled, (state, action) => {
  //       state.loading = false;
  //       state.user = action.payload.user;
  //       state.token = action.payload.token;
  //       localStorage.setItem('token', action.payload.token);
  //       localStorage.setItem('user', JSON.stringify(action.payload.user));
  //     })
  //     .addCase(loginUser.rejected, (state, action) => {
  //       state.loading = false;
  //       state.error = action.payload;
  //     });
  // },


    reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
    },

    setUser: (state, action) => {
      state.user = action.payload;
      localStorage.setItem('user', JSON.stringify(action.payload));
    },

    clearError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;

        localStorage.setItem('token', action.payload.token);
        localStorage.setItem('user', JSON.stringify(action.payload.user));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
      });
  }
});

export const { logout, setUser, clearError } = authSlice.actions;
export default authSlice.reducer;
