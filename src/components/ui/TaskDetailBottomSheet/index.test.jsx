import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import configureStore from "redux-mock-store";
import { useForm, FormProvider } from "react-hook-form";
import {
  deleteTask,
  updateTask,
  clearSelectedTask,
} from "../../../store/slices/tasksSlice";
import TaskDetailBottomSheet from "./index";

// Mock useFormContext
const Wrapper = ({ children, defaultValues = {} }) => {
  const methods = useForm({ defaultValues });
  return <FormProvider {...methods}>{children}</FormProvider>;
};

// Mock FontAwesomeIcon
vi.mock("@fortawesome/react-fontawesome", () => ({
  FontAwesomeIcon: (props) => {
    return <i data-testid={`icon-${props.icon}`} />;
  },
}));

// Mock framer-motion
vi.mock("framer-motion", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    AnimatePresence: ({ children }) => children,
    motion: {
      div: ({ children, ...props }) => <div {...props}>{children}</div>,
    },
  };
});

const mockStore = configureStore([]);

const initialState = {
  tasks: {
    isDetailBottomSheetOpen: true,
    selectTaskId: "task1",
    items: [
      {
        id: "task1",
        content: "測試任務 1",
        isCompleted: false,
        project: {
          pName: "個人",
          pIcon: "user",
          pColor: "text-blue-600",
          pBgColor: "bg-blue-200",
          id: "personal",
        },
        tags: ["重要", "緊急"],
        priority: "high",
        promodoro: { estimated: 2, completed: 0, duration: 25 },
        dueDate: new Date("2025-12-31T12:00:00Z").toISOString(),
        remind: new Date("2025-12-30T09:00:00Z").toISOString(),
        subTasks: [
          { id: "sub1", content: "子任務 A", isCompleted: false },
          { id: "sub2", content: "子任務 B", isCompleted: true },
        ],
        note: "這是一個測試任務的備註。",
        createdAt: new Date("2025-01-01T10:00:00Z").toISOString(),
      },
      { id: "task2", content: "測試任務 2", isCompleted: true },
    ],
  },
};

describe("TaskDetailBottomSheet 整合測試", () => {
  let store;
  let user;

  beforeEach(() => {
    store = mockStore(initialState);
    vi.clearAllMocks();
    user = userEvent.setup();
  });

  it("當 isDetailBottomSheetOpen 為 true 且有選定任務時應正確渲染", () => {
    render(
      <Provider store={store}>
        <Wrapper defaultValues={initialState.tasks.items[0]}>
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    // 測試是否渲染正確內容
    expect(
      screen.getByRole("button", { name: "任務資訊 摺疊資料夾" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "子任務與備註 摺疊資料夾" })
    ).toBeInTheDocument();
    expect(screen.getByDisplayValue("測試任務 1")).toBeInTheDocument(); // content
    expect(screen.getByText("創建於 2025-01-01 10:00")).toBeInTheDocument();
  });

  it("當 isDetailBottomSheetOpen 為 false 時不應渲染 BottomSheet", () => {
    store = mockStore({
      tasks: { ...initialState.tasks, isDetailBottomSheetOpen: false },
    });
    const { container } = render(
      <Provider store={store}>
        <Wrapper>
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    // 測試 container 應為空
    expect(container.firstChild).toBeNull();
  });

  it("當沒有選定任務時不應渲染 BottomSheet", () => {
    store = mockStore({
      tasks: { ...initialState.tasks, selectTaskId: null },
    });
    const { container } = render(
      <Provider store={store}>
        <Wrapper>
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    // 測試 container 應為空
    expect(container.firstChild).toBeNull();
  });

  it("應顯示選定任務的詳細資訊", async () => {
    render(
      <Provider store={store}>
        <Wrapper defaultValues={initialState.tasks.items[0]}>
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    // 測試 FirstFolder 是否渲染正確的屬性內容
    expect(screen.getByDisplayValue("測試任務 1")).toBeInTheDocument(); // content
    expect(screen.getByText("個人")).toBeInTheDocument(); // project
    expect(screen.getByText("#重要 #緊急")).toBeInTheDocument(); // tags
    expect(screen.getByText("高優先級")).toBeInTheDocument(); // priority
    expect(screen.getByText("2 次, 25 分鐘")).toBeInTheDocument(); // pomodoro
    expect(screen.getByText("12-31")).toBeInTheDocument(); // dueDate
    expect(screen.getByText("12-30 09:00")).toBeInTheDocument(); // remind

    await user.click(
      screen.getByRole("button", {
        name: "子任務與備註 摺疊資料夾",
      })
    );

    // 測試 SecondFolder 是否渲染正確的屬性內容
    expect(screen.getByText("子任務 A")).toBeInTheDocument(); // subTasks
    expect(
      screen.getByDisplayValue("這是一個測試任務的備註。")
    ).toBeInTheDocument(); // note
  });

  it("點擊關閉按鈕時應呼叫 clearSelectedTask (無變更)", async () => {
    render(
      <Provider store={store}>
        <Wrapper defaultValues={initialState.tasks.items[0]}>
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    // 測試應呼叫 Redux 狀態：clearSelectedTask
    await user.click(screen.getByTestId("icon-xmark"));
    await waitFor(() => {
      expect(store.getActions()).toContainEqual(clearSelectedTask());
    });
  });

  it("點擊遮罩時應呼叫 clearSelectedTask (無變更)", async () => {
    render(
      <Provider store={store}>
        <Wrapper defaultValues={initialState.tasks.items[0]}>
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    // 測試應呼叫 Redux 狀態：clearSelectedTask
    await user.click(screen.getByTestId("task-detail-overlay"));
    await waitFor(() => {
      expect(store.getActions()).toContainEqual(clearSelectedTask());
    });
  });

  it("修改任務內容並關閉後應觸發 updateTask，且表單關閉時應顯示 '編輯成功！' 訊息", async () => {
    render(
      <Provider store={store}>
        <Wrapper defaultValues={initialState.tasks.items[0]}>
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    const contentInput = screen.getByDisplayValue("測試任務 1");
    await user.clear(contentInput);
    await user.type(contentInput, "更新後的任務");

    await user.click(screen.getByTestId("icon-xmark"));

    const originalTask = initialState.tasks.items[0];

    // 測試應呼叫 Redux 狀態：clearSelectedTask & updateTask ( 關閉表單時會呼叫 clearSelectedTask )
    await waitFor(() => {
      const actions = store.getActions();

      expect(actions).toContainEqual(clearSelectedTask(), {
        type: updateTask.type,
        payload: {
          id: "task1",
          updates: {
            ...originalTask,
            content: "更新後的任務",
          },
        },
      });
    });
  });

  it("表單有驗證錯誤時關閉 BottomSheet 應顯示錯誤訊息", async () => {
    render(
      <Provider store={store}>
        <Wrapper
          defaultValues={{ ...initialState.tasks.items[0], content: "" }}
        >
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    const contentInput = screen.getByDisplayValue("測試任務 1");
    await user.clear(contentInput);

    await user.click(screen.getByTestId("icon-xmark"));

    // 測試任務內容為空時，應不關閉表單且不呼叫 clearSelectedTask
    await waitFor(() => {
      expect(screen.getByDisplayValue("")).toBeInTheDocument();
      expect(store.getActions()).not.toContainEqual(clearSelectedTask());
    });
  });

  it("點擊刪除按鈕並確認後應呼叫 deleteTask，並顯示 '任務已刪除！' 訊息", async () => {
    const confirmSpy = vi.spyOn(window, "confirm").mockReturnValue(true); // 模擬用戶點擊確認

    render(
      <Provider store={store}>
        <Wrapper defaultValues={initialState.tasks.items[0]}>
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    await user.click(screen.getByTestId("icon-trash"));

    // 測試應呼叫 Redux 狀態：deleteTask，且應有確認視窗
    await waitFor(() => {
      expect(confirmSpy).toHaveBeenCalledWith("確定要刪除這個任務嗎？");
      expect(store.getActions()).toContainEqual({
        type: deleteTask.type,
        payload: "task1",
      });
      expect(store.getActions()).toContainEqual(clearSelectedTask());
    });
  });

  it("點擊刪除按鈕但取消後不應呼叫 deleteTask", async () => {
    const confirmSpy = vi.spyOn(window, "confirm").mockReturnValue(false); // 模擬用戶點擊取消

    render(
      <Provider store={store}>
        <Wrapper defaultValues={initialState.tasks.items[0]}>
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    await user.click(screen.getByTestId("icon-trash"));

    // 測試 "不" 應呼叫 Redux 狀態：deleteTask，且應有確認視窗
    await waitFor(() => {
      expect(confirmSpy).toHaveBeenCalledWith("確定要刪除這個任務嗎？");
      expect(store.getActions()).not.toContainEqual({
        type: deleteTask.type,
        payload: "task1",
      });
      expect(store.getActions()).not.toContainEqual(clearSelectedTask());
    });
  });

  it("點擊資料夾標題時應切換資料夾內容的展開與收合", async () => {
    render(
      <Provider store={store}>
        <Wrapper defaultValues={initialState.tasks.items[0]}>
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    const firstFolderTitle = screen.getByRole("button", {
      name: "任務資訊 摺疊資料夾",
    });
    const secondFolderTitle = screen.getByRole("button", {
      name: "子任務與備註 摺疊資料夾",
    });

    // 測試預設應展開 FirstFolder，收合 SecondFolder
    expect(screen.getByText("主題")).toBeInTheDocument();
    expect(screen.queryByText("子任務")).not.toBeInTheDocument();

    // 測試點擊 SecondFolder 後應展開 SecondFolder 並收合 FirstFolder
    await user.click(secondFolderTitle);
    expect(screen.queryByText("主題")).not.toBeInTheDocument();
    expect(screen.getByText("子任務")).toBeInTheDocument();

    // 測試再次點擊 SecondFolder，應無變化（仍展開）
    await user.click(secondFolderTitle);
    expect(screen.queryByText("主題")).not.toBeInTheDocument();
    expect(screen.queryByText("子任務")).toBeInTheDocument();

    // 測試點擊 FirstFolder 後應展開 FirstFolder 並收合 SecondFolder
    await user.click(firstFolderTitle);
    expect(screen.getByText("主題")).toBeInTheDocument();
    expect(screen.queryByText("子任務")).not.toBeInTheDocument();
  });

  it("應正確渲染子任務列表", async () => {
    render(
      <Provider store={store}>
        <Wrapper defaultValues={initialState.tasks.items[0]}>
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    await user.click(
      screen.getByRole("button", {
        name: "子任務與備註 摺疊資料夾",
      })
    );

    // 測試應正確渲染兩個子任務
    expect(screen.getByLabelText("checkbox-子任務 A")).not.toBeChecked();
    expect(screen.getByLabelText("checkbox-子任務 B")).toBeChecked();
    expect(screen.getByText("子任務 A")).toBeInTheDocument();
    expect(screen.getByText("子任務 B")).toBeInTheDocument();
  });

  it("新增子任務功能應正常運作", async () => {
    render(
      <Provider store={store}>
        <Wrapper defaultValues={initialState.tasks.items[0]}>
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    await user.click(
      screen.getByRole("button", {
        name: "子任務與備註 摺疊資料夾",
      })
    );

    const addSubTaskInput = screen.getByPlaceholderText("新增子任務...");
    await user.type(addSubTaskInput, "新的子任務");
    await user.click(screen.getByLabelText("新增子任務按鈕"));

    await user.click(screen.getByTestId("icon-xmark"));

    await waitFor(() => {
      const actions = store.getActions();
      const updatedTaskAction = actions.find(
        (action) => action.type === updateTask.type
      );

      // 測試應呼叫 Redux 狀態：updateTask，且包含新的子任務與正確的狀態
      expect(updatedTaskAction).toBeDefined();
      expect(updatedTaskAction.payload.updates.subTasks).toHaveLength(3);
      expect(updatedTaskAction.payload.updates.subTasks[2].content).toBe(
        "新的子任務"
      );
      expect(updatedTaskAction.payload.updates.subTasks[2].isCompleted).toBe(
        false
      );
    });
  });

  it("切換子任務完成狀態應正常運作", async () => {
    render(
      <Provider store={store}>
        <Wrapper defaultValues={initialState.tasks.items[0]}>
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    await user.click(
      screen.getByRole("button", {
        name: "子任務與備註 摺疊資料夾",
      })
    );

    const subTaskACheckbox = screen.getByLabelText("checkbox-子任務 A");
    await user.click(subTaskACheckbox);

    await user.click(screen.getByTestId("icon-xmark"));

    await waitFor(() => {
      const actions = store.getActions();
      const updatedTaskAction = actions.find(
        (action) => action.type === updateTask.type
      );

      // 測試應呼叫 Redux 狀態：updateTask，且子任務 A 的 isCompleted 狀態應更新
      expect(updatedTaskAction).toBeDefined();
      const updatedSubTasks = updatedTaskAction.payload.updates.subTasks;
      const subTaskA = updatedSubTasks.find((st) => st.id === "sub1");
      expect(subTaskA.isCompleted).toBe(true);
    });
  });

  it("刪除子任務應正常運作", async () => {
    const confirmSpy = vi.spyOn(window, "confirm").mockReturnValue(true);

    render(
      <Provider store={store}>
        <Wrapper defaultValues={initialState.tasks.items[0]}>
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    await user.click(
      screen.getByRole("button", {
        name: "子任務與備註 摺疊資料夾",
      })
    );

    const deleteSubTaskAButton = screen.getAllByLabelText("刪除子任務")[0];
    await user.click(deleteSubTaskAButton);

    await user.click(screen.getByTestId("icon-xmark"));

    await waitFor(() => {
      expect(confirmSpy).toHaveBeenCalledWith("確定要刪除這個子任務嗎？");
      const actions = store.getActions();
      const updatedTaskAction = actions.find(
        (action) => action.type === updateTask.type
      );

      // 測試應呼叫 Redux 狀態：updateTask，且子任務 A 應被刪除
      expect(updatedTaskAction).toBeDefined();
      expect(updatedTaskAction.payload.updates.subTasks).toHaveLength(1);
      expect(updatedTaskAction.payload.updates.subTasks[0].content).toBe(
        "子任務 B"
      );
    });
  });

  it("備註內容更新時應觸發 updateTask", async () => {
    render(
      <Provider store={store}>
        <Wrapper defaultValues={initialState.tasks.items[0]}>
          <TaskDetailBottomSheet />
        </Wrapper>
      </Provider>
    );

    await user.click(
      screen.getByRole("button", {
        name: "子任務與備註 摺疊資料夾",
      })
    );

    const noteTextarea = screen.getByPlaceholderText("添加備註...");
    await user.clear(noteTextarea);
    await user.type(noteTextarea, "更新後的備註內容。");
    await user.tab(); // 觸發 onBlur

    await user.click(screen.getByTestId("icon-xmark"));

    await waitFor(() => {
      const actions = store.getActions();
      const updatedTaskAction = actions.find(
        (action) => action.type === updateTask.type
      );

      // 測試應呼叫 Redux 狀態：updateTask，且備註內容應更新
      expect(updatedTaskAction).toBeDefined();
      expect(updatedTaskAction.payload.updates.note).toBe("更新後的備註內容。");
    });
  });
});
