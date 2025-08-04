import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as API from "../../api/index";

const SLICE_NAME = "todos";

// Async thunk
export const getTodos = createAsyncThunk(
  `${SLICE_NAME}/getTodos`,
  async (_, thunkAPI) => {
    try {
      const Token = localStorage.getItem("accessToken");
      const todos = await API.getTodos(Token);
      return todos;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

export const createTodo = createAsyncThunk(
  `${SLICE_NAME}/createTodo`,
  async (newTodo, thunkAPI) => {
    try {
      const accessToken = localStorage.getItem("accessToken");
      const createdTodo = await API.createTodo(newTodo, accessToken);
      return createdTodo;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

export const updateTodo = createAsyncThunk(
  `${SLICE_NAME}/updateTodo`,
  async (updatedTodoValues, thunkAPI) => {
    try {
      const accessToken = localStorage.getItem("accessToken");
      const updatedTodo = await API.updateTodo(updatedTodoValues, accessToken);
      return updatedTodo;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

export const deleteTodo = createAsyncThunk(
  `${SLICE_NAME}/deleteTodo`,
  async (id, thunkAPI) => {
    try {
      const accessToken = localStorage.getItem("accessToken");
      await API.deleteTodo(id, accessToken);
    return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

const initialState = {
  todos: [],
  isLoading: false,
  error: null,
};

const todoSlice = createSlice({
  name: SLICE_NAME,
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      //get todos
      .addCase(getTodos.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getTodos.fulfilled, (state, action) => {
        state.isLoading = false;
        state.todos = action.payload;
      })
      .addCase(getTodos.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      //create todo
      .addCase(createTodo.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createTodo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.todos.push(action.payload);
      })
      .addCase(createTodo.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      /// update todo
      .addCase(updateTodo.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateTodo.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.todos.findIndex(
          (todo) => todo._id === action.payload._id
        );
        if (index !== -1) {
          state.todos[index] = action.payload;
        }
      })
      .addCase(updateTodo.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // delete todo
      .addCase(deleteTodo.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.todos = state.todos.filter((todo) => todo._id !== action.payload);
      })
      .addCase(deleteTodo.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default todoSlice.reducer;
