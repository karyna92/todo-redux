import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as API from "../../api/index";
import {
  refreshSession,
  saveTokens,
  clearTokens,
} from "../../services/authService";

const SLICE_NAME = "user";

// Async Thunks
export const registerUser = createAsyncThunk(
  `${SLICE_NAME}/registerUser`,
  async (userData, thunkAPI) => {
    try {
      const data = await API.registerUser(userData);
       const tokens = saveTokens(data.tokens);
    return { user: data.user, tokens };

    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

export const loginUser = createAsyncThunk(
  `${SLICE_NAME}/loginUser`,
  async (credentials, thunkAPI) => {
    try {
      const data  = await API.loginUser(credentials);
       const tokens = saveTokens(data.tokens);
       console.log(tokens)
   return { user: data.user, tokens };
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

export const fetchCurrentUser = createAsyncThunk(
  `${SLICE_NAME}/fetchCurrentUser`,
  async (_, thunkAPI) => {
    const accessToken = localStorage.getItem("accessToken");
    const navigate = thunkAPI.extra.navigate; // or pass navigate somehow

    if (!accessToken) {
      return thunkAPI.rejectWithValue("No access token");
    }

    try {
      const { data } = await API.fetchCurrentUser(accessToken);
      return data.user;
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        // Token expired 
        await refreshSession(() => {
          clearTokens();
          if (navigate) navigate("/login");
        });

        const newAccessToken = localStorage.getItem("accessToken");
        if (!newAccessToken) {
          return thunkAPI.rejectWithValue("No access token after refresh");
        }
        const { data } = await API.fetchCurrentUser(newAccessToken);
        return data.user;
      }
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

const initialState = { user: null, isLoading: false, error: null };

const userSlice = createSlice({
  name: SLICE_NAME,
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      clearTokens();
    },
  },
  extraReducers: (builder) => {
     builder
       // Register
       .addCase(registerUser.pending, (state) => {
         state.isLoading = true;
         state.error = null;
       })
       .addCase(registerUser.fulfilled, (state, action) => {
         state.isLoading = false;
         state.user = action.payload;
       })
       .addCase(registerUser.rejected, (state, action) => {
         state.isLoading = false;
         state.error = action.payload;
       })

       // Login
       .addCase(loginUser.pending, (state) => {
         state.isLoading = true;
         state.error = null;
       })
       .addCase(loginUser.fulfilled, (state, action) => {
         state.isLoading = false;
         state.user = action.payload;
       })
       .addCase(loginUser.rejected, (state, action) => {
         state.isLoading = false;
         state.error = action.payload;
       })

       // Fetch Current User
       .addCase(fetchCurrentUser.pending, (state) => {
         state.isLoading = true;
         state.error = null;
       })
       .addCase(fetchCurrentUser.fulfilled, (state, action) => {
         state.isLoading = false;
         state.user = action.payload;
       })
       .addCase(fetchCurrentUser.rejected, (state, action) => {
         state.isLoading = false;
         state.error = action.payload;
       });
  },
});

export const { logout } = userSlice.actions;
export default userSlice.reducer;
