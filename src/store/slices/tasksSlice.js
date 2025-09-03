import { createSlice } from "@reduxjs/toolkit";
import { mockTasks } from "../../feature/home-view/mockTasks";

const initialState = {
  items: mockTasks,

  // 異步處理
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,

  // 任務詳情
  selectTaskId: null,
  isDetailModalOpen: false,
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
      state.items = state.items.filter((task) => task.id !== action.payload);

      if (state.selectTaskId === action.payload) {
        state.selectTaskId = null;
        state.isDetailModalOpen = false;
      }
    },

    // 子任務完成開關
    toggleSubTaskCompletion: (state, action) => {
      const { taskId, subTaskId } = action.payload;
      const task = state.items.find((task) => task.id === taskId);
      if (task && task.subTasks) {
        const subTask = task.subTasks.find((st) => st.id === subTaskId);
        if (subTask) {
          subTask.isCompleted = !subTask.isCompleted;
        }
      }
    },

    // 新增子任務
    addSubTask: (state, action) => {
      const { taskId, subTaskContent } = action.payload;
      const task = state.items.find((task) => task.id === taskId);
      if (task) {
        if (!task.subTasks) {
          task.subTasks = [];
        }
        task.subTasks.push({
          id: String(Date.now()),
          content: subTaskContent,
          isCompleted: false,
        });
      }
    },

    // 刪除子任務
    deleteSubTask: (state, action) => {
      const { taskId, subTaskId } = action.payload;
      const task = state.items.find((task) => task.id === taskId);
      if (task && task.subTasks) {
        task.subTasks = task.subTasks.filter((st) => st.id !== subTaskId);
      }
    },

    // 點選任務並開啟詳情 Modal
    selectTask: (state, action) => {
      state.selectTaskId = action.payload;
      state.isDetailModalOpen = true;
    },

    // 清除選中任務並關閉詳情 Modal
    clearSelectedTask: (state) => {
      state.selectTaskId = null;
      state.isDetailModalOpen = false;
    },
  },
});

export const {
  toggleTaskCompletion,
  addTask,
  updateTask,
  deleteTask,
  toggleSubTaskCompletion,
  addSubTask,
  deleteSubTask,
  selectTask,
  clearSelectedTask,
} = tasksSlice.actions;

export default tasksSlice.reducer;
