import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskItem from "./index";

// --- Mock 子元件 ---
vi.mock("./TaskCheckbox", () => ({
  default: vi.fn((props) => (
    <div
      data-testid="mock-task-checkbox"
      data-iscompleted={props.isCompleted ? "true" : "false"}
      onClick={(e) => {
        e.stopPropagation();
        props.onToggle();
      }}
    >
      MockTaskCheckbox (isCompleted: {props.isCompleted ? "true" : "false"})
    </div>
  )),
}));

vi.mock("./TaskContent", () => ({
  default: vi.fn((props) => (
    <div
      data-testid="mock-task-content"
      data-content={props.content}
      data-tags={props.tags ? props.tags.join(",") : ""}
      data-iscompleted={props.isCompleted ? "true" : "false"}
    >
      MockTaskContent (content: {props.content})
    </div>
  )),
}));

vi.mock("./TaskMetadata", () => ({
  default: vi.fn((props) => (
    <div
      data-testid="mock-task-metadata"
      data-pname={props.pName}
      data-picon={props.pIcon}
      data-pbgbcolor={props.pBgColor}
      data-pcolor={props.pColor}
      data-estimated={props.estimated.toString()}
      data-completed={props.completed.toString()}
      data-remind={props.remind ? "true" : "false"}
      data-subtasks={
        props.subTasks
          ? props.subTasks.length > 0
            ? "true"
            : "false"
          : "false"
      }
      data-note={props.note ? "true" : "false"}
    >
      MockTaskMetadata (pName: {props.pName})
    </div>
  )),
}));

vi.mock("./TaskPriorityCorner", () => ({
  default: vi.fn((props) => (
    <div
      data-testid="mock-task-priority-corner"
      data-priority={props.priority}
      data-iscompleted={props.isCompleted ? "true" : "false"}
    >
      MockTaskPriorityCorner (priority: {props.priority})
    </div>
  )),
}));

vi.mock("./TaskActions", () => ({
  default: vi.fn((props) => (
    <div
      data-testid="mock-task-actions"
      data-duedate={props.dueDate ? "true" : "false"}
      data-iscompleted={props.isCompleted ? "true" : "false"}
    >
      MockTaskActions (dueDate: {props.dueDate ? "true" : "false"}, isCompleted:{" "}
      {props.isCompleted ? "true" : "false"})
    </div>
  )),
}));

// Mock cn
vi.mock("../../../utils/cn", () => ({
  default: vi.fn((...args) => args.filter(Boolean).join(" ")),
}));

// --- 測試資料 ---
const mockTask = {
  id: "1",
  content: "我的測試",
  isCompleted: false,
  project: {
    pName: "任務",
    pIcon: "folder",
    pColor: "text-blue-500",
    pBgColor: "bg-blue-200",
  },
  subTasks: [],
  tags: ["重要", "測試"],
  dueDate: "2024-12-31T12:00:00.000Z",
  remind: "2024-12-31T12:00:00.000Z",
  priority: "high",
  promodoro: { estimated: 2, completed: 0 },
  note: "這是一個測試任務筆記",
};

describe("TaskItem 整合測試", () => {
  it("應根據 task prop 渲染所有子元件並傳遞正確的 props", () => {
    const onToggleCompleteMock = vi.fn();
    const onSelectTaskMock = vi.fn();

    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={onToggleCompleteMock}
        onSelectTask={onSelectTaskMock}
      />
    );

    // 測試 TaskCheckbox 是否被渲染並接收到正確的 props
    const taskCheckbox = screen.getByTestId("mock-task-checkbox");
    expect(taskCheckbox).toBeInTheDocument();
    expect(taskCheckbox).toHaveAttribute("data-iscompleted", "false");

    // 測試 TaskPriorityCorner 是否被渲染並接收到正確的 props
    const taskPriorityCorner = screen.getByTestId("mock-task-priority-corner");
    expect(taskPriorityCorner).toBeInTheDocument();
    expect(taskPriorityCorner).toHaveAttribute("data-priority", "high");
    expect(taskPriorityCorner).toHaveAttribute("data-iscompleted", "false");

    // 測試 TaskContent 是否被渲染並接收到正確的 props
    const taskContent = screen.getByTestId("mock-task-content");
    expect(taskContent).toBeInTheDocument();
    expect(taskContent).toHaveAttribute("data-content", mockTask.content);
    expect(taskContent).toHaveAttribute("data-iscompleted", "false");
    expect(taskContent).toHaveAttribute("data-tags", mockTask.tags.join(",")); // tags 應轉成字串

    // 測試 TaskMetadata 是否被渲染並接收到正確的 props
    const taskMetadata = screen.getByTestId("mock-task-metadata");
    expect(taskMetadata).toBeInTheDocument();
    expect(taskMetadata).toHaveAttribute("data-pname", mockTask.project.pName);
    expect(taskMetadata).toHaveAttribute("data-picon", mockTask.project.pIcon);
    expect(taskMetadata).toHaveAttribute(
      "data-pbgbcolor",
      mockTask.project.pBgColor
    );
    expect(taskMetadata).toHaveAttribute(
      "data-pcolor",
      mockTask.project.pColor
    );
    expect(taskMetadata).toHaveAttribute(
      "data-estimated",
      mockTask.promodoro.estimated.toString()
    );
    expect(taskMetadata).toHaveAttribute(
      "data-completed",
      mockTask.promodoro.completed.toString()
    );
    expect(taskMetadata).toHaveAttribute("data-remind", "true");
    expect(taskMetadata).toHaveAttribute("data-subtasks", "false");
    expect(taskMetadata).toHaveAttribute("data-note", "true");

    // 測試 TaskActions 是否被渲染並接收到正確的 props
    const taskActions = screen.getByTestId("mock-task-actions");
    expect(taskActions).toBeInTheDocument();
    expect(taskActions).toHaveAttribute("data-duedate", "true");
    expect(taskActions).toHaveAttribute("data-iscompleted", "false");
  });

  it("當 task 為完成狀態時，TaskItem 應有正確的樣式且子元件接收到 isCompleted 為 true", () => {
    const completedTask = { ...mockTask, isCompleted: true };
    const onToggleCompleteMock = vi.fn();
    const onSelectTaskMock = vi.fn();

    render(
      <TaskItem
        task={completedTask}
        onToggleComplete={onToggleCompleteMock}
        onSelectTask={onSelectTaskMock}
      />
    );

    // 測試 TaskItem 容器是否應用了 opacity-60
    const taskItemContainer = screen.getByTestId(`task-item-${mockTask.id}`);
    expect(taskItemContainer).toHaveClass("opacity-60");

    // 測試 TaskCheckbox 接收到 isCompleted 為 true
    const taskCheckbox = screen.getByTestId("mock-task-checkbox");
    expect(taskCheckbox).toHaveAttribute("data-iscompleted", "true");

    // 測試 TaskPriorityCorner 接收到 isCompleted 為 true
    const taskPriorityCorner = screen.getByTestId("mock-task-priority-corner");
    expect(taskPriorityCorner).toHaveAttribute("data-iscompleted", "true");

    // 測試 TaskContent 接收到 isCompleted 為 true
    const taskContent = screen.getByTestId("mock-task-content");
    expect(taskContent).toHaveAttribute("data-iscompleted", "true");

    // 測試 TaskActions 接收到 isCompleted 為 true
    const taskActions = screen.getByTestId("mock-task-actions");
    expect(taskActions).toHaveAttribute("data-iscompleted", "true");
  });

  it("點擊 TaskItem 應調用 onSelectTask 回調函數", async () => {
    const user = userEvent.setup();
    const onToggleCompleteMock = vi.fn();
    const onSelectTaskMock = vi.fn();

    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={onToggleCompleteMock}
        onSelectTask={onSelectTaskMock}
      />
    );

    const taskItemContainer = screen.getByTestId(`task-item-${mockTask.id}`);
    await user.click(taskItemContainer);

    // 測試點擊 TaskItem 應觸發 onSelectTask
    expect(onSelectTaskMock).toHaveBeenCalledTimes(1);
    expect(onSelectTaskMock).toHaveBeenCalledWith(mockTask.id);
  });

  it("點擊 TaskCheckbox 應調用 onToggleComplete 回調函數且不觸發 onSelectTask", async () => {
    const user = userEvent.setup();
    const onToggleCompleteMock = vi.fn();
    const onSelectTaskMock = vi.fn();

    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={onToggleCompleteMock}
        onSelectTask={onSelectTaskMock}
      />
    );

    const taskCheckbox = screen.getByTestId("mock-task-checkbox");
    await user.click(taskCheckbox);

    // 測試點擊 Checkbox 應觸發 onToggleComplete
    expect(onToggleCompleteMock).toHaveBeenCalledTimes(1);
    expect(onToggleCompleteMock).toHaveBeenCalledWith(mockTask.id);

    // 測試點擊 Checkbox 不應觸發 TaskItem 的點擊
    expect(onSelectTaskMock).not.toHaveBeenCalled();
  });

  it("點擊 TaskActions 區域應不觸發 onSelectTask", async () => {
    const user = userEvent.setup();
    const onToggleCompleteMock = vi.fn();
    const onSelectTaskMock = vi.fn();

    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={onToggleCompleteMock}
        onSelectTask={onSelectTaskMock}
      />
    );

    const taskActionsArea = screen.getByTestId("mock-task-actions");
    await user.click(taskActionsArea);

    // 測試 TaskActions 不應觸發 TaskItem 的點擊
    expect(onSelectTaskMock).not.toHaveBeenCalled();
  });

  it("當沒有 project prop 時，應使用預設值", () => {
    const taskWithoutProject = { ...mockTask, project: undefined };
    render(
      <TaskItem
        task={taskWithoutProject}
        onToggleComplete={vi.fn()}
        onSelectTask={vi.fn()}
      />
    );

    // 測試應使用預設值
    const taskMetadata = screen.getByTestId("mock-task-metadata");
    expect(taskMetadata).toHaveAttribute("data-pname", "任務");
    expect(taskMetadata).toHaveAttribute("data-picon", "inbox");
    expect(taskMetadata).toHaveAttribute("data-pbgbcolor", "bg-gray-200");
    expect(taskMetadata).toHaveAttribute("data-pcolor", "text-gray-600");
  });

  it("當沒有 promodoro prop 時，應使用預設值", () => {
    const taskWithoutPromodoro = { ...mockTask, promodoro: undefined };
    render(
      <TaskItem
        task={taskWithoutPromodoro}
        onToggleComplete={vi.fn()}
        onSelectTask={vi.fn()}
      />
    );

    // 測試應使用預設值
    const taskMetadata = screen.getByTestId("mock-task-metadata");
    expect(taskMetadata).toHaveAttribute("data-estimated", "0");
    expect(taskMetadata).toHaveAttribute("data-completed", "0");
  });

  it("當沒有 tags, subTasks, remind, note 時，應使用預設值", () => {
    const taskMinimal = {
      ...mockTask,
      tags: undefined,
      subTasks: undefined,
      remind: undefined,
      note: undefined,
      dueDate: null,
    };
    render(
      <TaskItem
        task={taskMinimal}
        onToggleComplete={vi.fn()}
        onSelectTask={vi.fn()}
      />
    );

    // 測試 tags 應顯示空字串
    const taskContent = screen.getByTestId("mock-task-content");
    expect(taskContent).toHaveAttribute("data-tags", "");

    // 測試當 Metadata 元件找不到或為 null 時應為 false
    const taskMetadata = screen.getByTestId("mock-task-metadata");
    expect(taskMetadata).toHaveAttribute("data-remind", "false");
    expect(taskMetadata).toHaveAttribute("data-subtasks", "false");
    expect(taskMetadata).toHaveAttribute("data-note", "false");

    // 測試 dueDate 應為 false
    const taskActions = screen.getByTestId("mock-task-actions");
    expect(taskActions).toHaveAttribute("data-duedate", "false");
  });
});
