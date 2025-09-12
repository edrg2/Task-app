import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { FormProvider, useForm } from "react-hook-form";
import SecondFolder from "./SecondFolder";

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

describe("SecondFolder 單元測試", () => {
  const onAddSubTaskMock = vi.fn();
  const onToggleSubTaskMock = vi.fn();
  const onDeleteSubTaskMock = vi.fn();

  beforeEach(() => {
    onAddSubTaskMock.mockClear();
    onToggleSubTaskMock.mockClear();
    onDeleteSubTaskMock.mockClear();
  });

  it("應渲染 subTask 與 note 的預設值 (空值)，與相對應的 icon", () => {
    render(
      <Wrapper>
        <SecondFolder
          onAddSubTask={onAddSubTaskMock}
          onToggleSubTask={onToggleSubTaskMock}
          onDeleteSubTask={onDeleteSubTaskMock}
        />
      </Wrapper>
    );

    // 應正確渲染 子任務 相關 UI
    expect(screen.getByTestId("icon-list-check")).toBeInTheDocument();
    expect(screen.getByText("子任務")).toBeInTheDocument();
    expect(screen.getByText("尚無子任務")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("新增子任務...")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "新增子任務按鈕" })
    ).toBeDisabled(); // 加號按鈕預設應該禁用
    expect(screen.getByTestId("icon-plus")).toBeInTheDocument();

    // 應正確渲染 備註 相關 UI
    expect(screen.getByTestId("icon-file-lines")).toBeInTheDocument();
    expect(screen.getByText("備註")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("添加備註...")).toBeInTheDocument();
  });

  it("當 input 有值時，新增按鈕應取消禁用", async () => {
    render(
      <Wrapper>
        <SecondFolder
          onAddSubTask={onAddSubTaskMock}
          onToggleSubTask={onToggleSubTaskMock}
          onDeleteSubTask={onDeleteSubTaskMock}
        />
      </Wrapper>
    );

    const input = screen.getByPlaceholderText("新增子任務...");
    const addButton = screen.getByRole("button", { name: "新增子任務按鈕" });

    // 測試 新增按鈕 預設為禁用
    expect(addButton).toBeDisabled();

    // 測試 新增按鈕 應更改為可用
    await userEvent.type(input, "New SubTask");
    expect(addButton).not.toBeDisabled();

    // 測試 新增按鈕 應再更改回禁用
    await userEvent.clear(input);
    expect(addButton).toBeDisabled();
  });

  it("當新增按鈕按下後，應正確呼叫 onAddSubTask 並清空 input", async () => {
    render(
      <Wrapper>
        <SecondFolder
          onAddSubTask={onAddSubTaskMock}
          onToggleSubTask={onToggleSubTaskMock}
          onDeleteSubTask={onDeleteSubTaskMock}
        />
      </Wrapper>
    );

    const input = screen.getByPlaceholderText("新增子任務...");
    const addButton = screen.getByRole("button", { name: "新增子任務按鈕" });

    await userEvent.type(input, "First SubTask");
    await userEvent.click(addButton);

    // 測試應呼叫函式 1 次，且做好善後操作
    expect(onAddSubTaskMock).toHaveBeenCalledTimes(1);
    expect(onAddSubTaskMock).toHaveBeenCalledWith("First SubTask");
    expect(input).toHaveValue("");
    expect(addButton).toBeDisabled();
  });

  it("當input 輸入按下 Enter 後，應正確呼叫 onAddSubTask 並清空 input", async () => {
    render(
      <Wrapper>
        <SecondFolder
          onAddSubTask={onAddSubTaskMock}
          onToggleSubTask={onToggleSubTaskMock}
          onDeleteSubTask={onDeleteSubTaskMock}
        />
      </Wrapper>
    );

    const input = screen.getByPlaceholderText("新增子任務...");

    await userEvent.type(input, "Second SubTask{enter}");

    // 測試應呼叫函式 1 次，且做好善後操作
    expect(onAddSubTaskMock).toHaveBeenCalledTimes(1);
    expect(onAddSubTaskMock).toHaveBeenCalledWith("Second SubTask");
    expect(input).toHaveValue("");
  });

  it("應渲染正確的傳入值", () => {
    const defaultSubTasks = [
      { id: "1", content: "Completed Task", isCompleted: true },
      { id: "2", content: "Test Task", isCompleted: false },
    ];
    render(
      <Wrapper defaultValues={{ subTasks: defaultSubTasks }}>
        <SecondFolder
          onAddSubTask={onAddSubTaskMock}
          onToggleSubTask={onToggleSubTaskMock}
          onDeleteSubTask={onDeleteSubTaskMock}
        />
      </Wrapper>
    );

    // 測試應正確渲染兩個子任務，完成時應有刪除線
    const completedTask = screen.getByText("Completed Task");
    expect(completedTask).toBeInTheDocument();
    expect(completedTask).toHaveClass("line-through");

    const pendingTask = screen.getByText("Test Task");
    expect(pendingTask).toBeInTheDocument();
    expect(pendingTask).not.toHaveClass("line-through");

    // 測試 checkbox 的狀態
    expect(
      screen.getByRole("checkbox", { name: "checkbox-Completed Task" })
    ).toBeChecked();
    expect(
      screen.getByRole("checkbox", { name: "checkbox-Test Task" })
    ).not.toBeChecked();

    // 應該有兩個刪除按鈕
    expect(screen.getAllByLabelText("刪除子任務")).toHaveLength(2);
  });

  it("當 checkbox 被按下後，應呼叫 onToggleSubTask 函式", async () => {
    const defaultSubTasks = [
      { id: "1", content: "Test Task", isCompleted: false },
    ];
    render(
      <Wrapper defaultValues={{ subTasks: defaultSubTasks }}>
        <SecondFolder
          onAddSubTask={onAddSubTaskMock}
          onToggleSubTask={onToggleSubTaskMock}
          onDeleteSubTask={onDeleteSubTaskMock}
        />
      </Wrapper>
    );

    const checkbox = screen.getByRole("checkbox", {
      name: "checkbox-Test Task",
    });
    await userEvent.click(checkbox);

    // 測試應呼叫函式 1 次，並帶入正確的 id
    expect(onToggleSubTaskMock).toHaveBeenCalledTimes(1);
    expect(onToggleSubTaskMock).toHaveBeenCalledWith("1");
  });

  it("當刪除按鈕被按下時，應呼叫 onDeleteSubTask 函式", async () => {
    const defaultSubTasks = [
      { id: "1", content: "Delete Task", isCompleted: false },
    ];
    render(
      <Wrapper defaultValues={{ subTasks: defaultSubTasks }}>
        <SecondFolder
          onAddSubTask={onAddSubTaskMock}
          onToggleSubTask={onToggleSubTaskMock}
          onDeleteSubTask={onDeleteSubTaskMock}
        />
      </Wrapper>
    );

    const deleteButton = screen.getByLabelText("刪除子任務");
    await userEvent.click(deleteButton);

    // 測試應呼叫函式 1 次，並帶入正確的 id
    expect(onDeleteSubTaskMock).toHaveBeenCalledTimes(1);
    expect(onDeleteSubTaskMock).toHaveBeenCalledWith("1");
  });

  it("note 的 textarea 應能即時更新", async () => {
    const defaultNote = "Initial note content.";
    render(
      <Wrapper defaultValues={{ note: defaultNote }}>
        <SecondFolder
          onAddSubTask={onAddSubTaskMock}
          onToggleSubTask={onToggleSubTaskMock}
          onDeleteSubTask={onDeleteSubTaskMock}
        />
      </Wrapper>
    );

    // 測試應有預設值
    const textarea = screen.getByPlaceholderText("添加備註...");
    expect(textarea).toHaveValue(defaultNote);

    // 測試應能更新輸入值
    await userEvent.clear(textarea);
    await userEvent.type(textarea, "Updated note content.");
    expect(textarea).toHaveValue("Updated note content.");
  });
});
