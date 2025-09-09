import { createSlice } from "@reduxjs/toolkit";
import { mockTasks } from "../../feature/home-view/mockTasks";

const initialState = {
  items: mockTasks,

  // 異步處理
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,

  // 任務詳情
  selectTaskId: null,
  isDetailBottomSheetOpen: false,
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    // 完成開關
    toggleTaskCompletion: (state, action) => {
      const existingTask = state.items.find(
        (task) => task.id === action.payload
      );
      if (existingTask) {
        existingTask.isCompleted = !existingTask.isCompleted;
      }
    },

    // 新增任務
    addTask: (state, action) => {
      state.items.push(action.payload);
    },

    // 更新任務
    updateTask: (state, action) => {
      const { id, updates } = action.payload;
      const existingTask = state.items.find((task) => task.id === id);
      if (existingTask) {
        Object.assign(existingTask, updates);
      }
    },

    // 刪除任務
    deleteTask: (state, action) => {
      const taskIdToDelete = action.payload;
      state.items = state.items.filter((task) => task.id !== taskIdToDelete);
      state.isDetailBottomSheetOpen = false;
      state.selectTaskId = null;
    },

    // 點選任務並開啟詳情 BottomSheet
    selectTask: (state, action) => {
      state.selectTaskId = action.payload;
      state.isDetailBottomSheetOpen = true;
    },

    // 清除選中任務並關閉詳情 BottomSheet
    clearSelectedTask: (state) => {
      state.selectTaskId = null;
      state.isDetailBottomSheetOpen = false;
    },
  },
});

export const {
  toggleTaskCompletion,
  addTask,
  updateTask,
  deleteTask,
  selectTask,
  clearSelectedTask,
} = tasksSlice.actions;

export default tasksSlice.reducer;
