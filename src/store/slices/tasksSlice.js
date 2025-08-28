import { createSlice } from "@reduxjs/toolkit";
import { mockTasks } from "../../feature/home-view/mockTasks";

const initialState = {
  items: mockTasks,
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.items.push(action.payload);
    },

    toggleTaskCompletion: (state, action) => {
      const existingTask = state.items.find(
        (task) => task.id === action.payload
      );
      if (existingTask) {
        existingTask.isCompleted = !existingTask.isCompleted;
      }
    },

    deleteTask: (state, action) => {
      state.items = state.items.filter((task) => task.id !== action.payload);
    },
  },
});

export const { addTask, toggleTaskCompletion, deleteTask } = tasksSlice.actions;

export default tasksSlice.reducer;
