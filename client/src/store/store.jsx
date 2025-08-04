import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slices/UserSlice";
import modalReducer from "./slices/ModalSlice";
import todoReducer from "./slices/TodoSlice";

const store = configureStore({
  reducer: {
    user: userReducer,
    modal: modalReducer,
    todos: todoReducer,
  },
});
export default store;