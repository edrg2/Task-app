import { describe, it, expect } from "vitest";
import tasksReducer, {
  toggleTaskCompletion,
  addTask,
  updateTask,
  deleteTask,
  selectTask,
  clearSelectedTask,
} from "./tasksSlice";

const mockInitialState = {
  items: [
    { id: "1", content: "任務 1", isCompleted: false },
    { id: "2", content: "任務 2", isCompleted: true },
    { id: "3", content: "任務 3", isCompleted: false },
  ],
  status: "idle",
  error: null,
  selectTaskId: null,
  isDetailBottomSheetOpen: false,
};

describe("tasksSlice", () => {
  it("應返回初始狀態 單元測試", () => {
    expect(tasksReducer(undefined, { type: "" })).toEqual({
      items: expect.any(Array),
      status: "idle",
      error: null,
      selectTaskId: null,
      isDetailBottomSheetOpen: false,
    });
  });

  it("應正確處理 toggleTaskCompletion", () => {
    // 測試 id:1 的 isCompleted 是否改為 true
    const state = tasksReducer(mockInitialState, toggleTaskCompletion("1"));
    expect(state.items.find((task) => task.id === "1").isCompleted).toBe(true);

    // 測試 id:1 的 isCompleted 是否改回 false
    const state2 = tasksReducer(state, toggleTaskCompletion("1"));
    expect(state2.items.find((task) => task.id === "1").isCompleted).toBe(
      false
    );

    // 測試不存在的 id 時，狀態不應改變
    const state3 = tasksReducer(mockInitialState, toggleTaskCompletion("99"));
    expect(state3).toEqual(mockInitialState);
  });

  it("應正確處理 addTask", () => {
    const newTask = {
      id: "4",
      content: "新任務",
      isCompleted: false,
    };
    const state = tasksReducer(mockInitialState, addTask(newTask));

    // 測試任務總長度是否 +1，且 newTask 應包含在裡面
    expect(state.items).toHaveLength(4);
    expect(state.items[3]).toEqual(newTask);
  });

  it("應正確處理 updateTask", () => {
    const updates = { content: "更新後的任務 1" };
    const state = tasksReducer(
      mockInitialState,
      updateTask({ id: "1", updates })
    );
    const updatedTask = state.items.find((task) => task.id === "1");

    // 測試 id:1 的 content 是否有更新，且其他狀態不應改變
    expect(updatedTask.content).toBe("更新後的任務 1");
    expect(updatedTask.isCompleted).toBe(false);

    // 測試不存在的 id 時，狀態不應改變
    const state2 = tasksReducer(
      mockInitialState,
      updateTask({ id: "99", updates })
    );
    expect(state2).toEqual(mockInitialState);
  });

  it("應正確處理 deleteTask", () => {
    const state = tasksReducer(mockInitialState, deleteTask("2"));

    // 測試任務總長度是否 -1，且不應包含 id:2 在裡面
    expect(state.items).toHaveLength(2);
    expect(state.items.find((task) => task.id === "2")).toBeUndefined();

    // 測試刪除後的操作應執行
    expect(state.isDetailBottomSheetOpen).toBe(false);
    expect(state.selectTaskId).toBe(null);

    const stateWithSelected = {
      ...mockInitialState,
      selectTaskId: "1",
      isDetailBottomSheetOpen: true,
    };
    const stateAfterDeleteSelected = tasksReducer(
      stateWithSelected,
      deleteTask("1")
    );

    // 測試當選取的任務刪除後，也應執行上述操作
    expect(stateAfterDeleteSelected.items).toHaveLength(2);
    expect(stateAfterDeleteSelected.isDetailBottomSheetOpen).toBe(false);
    expect(stateAfterDeleteSelected.selectTaskId).toBe(null);
  });

  it("應正確處理 selectTask", () => {
    const state = tasksReducer(mockInitialState, selectTask("1"));

    // 測試應正確開啟對應的 BottomSheet
    expect(state.selectTaskId).toBe("1");
    expect(state.isDetailBottomSheetOpen).toBe(true);

    // 測試當選取不同的任務時，也應正確開啟相對應的 BottomSheet
    const state2 = tasksReducer(state, selectTask("2"));
    expect(state2.selectTaskId).toBe("2");
    expect(state2.isDetailBottomSheetOpen).toBe(true);
  });

  it("應正確處理 clearSelectedTask", () => {
    const stateWithSelected = {
      ...mockInitialState,
      selectTaskId: "1",
      isDetailBottomSheetOpen: true,
    };
    const state = tasksReducer(stateWithSelected, clearSelectedTask());

    // 測試關閉時 id 應為 null，且關閉 BottomSheet
    expect(state.selectTaskId).toBe(null);
    expect(state.isDetailBottomSheetOpen).toBe(false);
  });
});
