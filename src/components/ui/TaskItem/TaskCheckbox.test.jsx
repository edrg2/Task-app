import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import TaskCheckbox from "./TaskCheckbox";

vi.mock("@fortawesome/react-fontawesome", () => ({
  FontAwesomeIcon: (props) => {
    return <i data-testid={props["data-testid"]} className={props.className} />;
  },
}));

describe("TaskCheckbox 單元測試", () => {
  it("應根據 isCompleted prop 顯示正確的狀態", () => {
    const { rerender } = render(
      <TaskCheckbox onToggle={() => {}} isCompleted={false} />
    );

    // 測試 isCompleted 為 false 時，checkbox 也為 false，且不應顯示 icon
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toHaveAttribute("aria-checked", "false");
    expect(screen.queryByTestId("icon-check")).not.toBeInTheDocument();
    expect(screen.getByLabelText("標記為未完成")).toBeInTheDocument();

    // 測試 isCompleted 為 true 時，checkbox 也為 true
    rerender(<TaskCheckbox onToggle={() => {}} isCompleted={true} />);
    expect(checkbox).toHaveAttribute("aria-checked", "true");
    expect(screen.getByLabelText("標記為已完成")).toBeInTheDocument();

    // 測試 mock 的 icon 是否存在
    const mockIcon = screen.getByTestId("icon-check");
    expect(mockIcon).toBeInTheDocument();
    expect(mockIcon).toHaveClass("text-background");
    expect(mockIcon).toHaveClass("text-sm");
  });

  it("點擊時應呼叫 onToggle 函數", () => {
    const mockOnToggle = vi.fn();
    render(<TaskCheckbox onToggle={mockOnToggle} isCompleted={false} />);
    const checkbox = screen.getByRole("checkbox");

    fireEvent.click(checkbox);

    // 測試是否被呼叫
    expect(mockOnToggle).toHaveBeenCalledTimes(1);
  });
});
