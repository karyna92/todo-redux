import { createSlice } from "@reduxjs/toolkit";

const SLICE_NAME = "modal";

const initialState = {
  registerModal: false,
  addTodoModal : false,
};

const modalSlice = createSlice({
  name: SLICE_NAME,
  initialState,
  reducers: {
    toggleRegisterModal: (state) => {
      state.registerModal = !state.registerModal;
    },
    toggleAddTodoModal: (state) => {
      state.addTodoModal = !state.addTodoModal;
      },
  },
});

export const { toggleRegisterModal, toggleAddTodoModal } = modalSlice.actions;

export default modalSlice.reducer;
