import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import TaskPriorityCorner from "./TaskPriorityCorner";

describe("TaskPriorityCorner 單元測試", () => {
  it("當 priority 為 'high' 時應渲染紅色高優先級角標", () => {
    render(<TaskPriorityCorner priority="high" isCompleted={false} />);

    // 測試 priority 為 'high' 時應有相對應的 class
    const corner = screen.getByTitle("優先級: high");
    expect(corner).toBeInTheDocument();
    expect(corner).toHaveClass("border-t-red-500");
    expect(corner).toHaveClass("border-l-red-500");

    // 測試 priority 不應為透明
    expect(corner).not.toHaveClass("opacity-50");
  });

  it("當 priority 為 'medium' 時應渲染黃色中優先級角標", () => {
    render(<TaskPriorityCorner priority="medium" isCompleted={false} />);

    // 測試 priority 為 'medium' 時應有相對應的 class
    const corner = screen.getByTitle("優先級: medium");
    expect(corner).toBeInTheDocument();
    expect(corner).toHaveClass("border-t-yellow-500");
    expect(corner).toHaveClass("border-l-yellow-500");

    // 測試 priority 不應為透明
    expect(corner).not.toHaveClass("opacity-50");
  });

  it("當 priority 為 'low' 時應渲染綠色低優先級角標", () => {
    render(<TaskPriorityCorner priority="low" isCompleted={false} />);

    // 測試 priority 為 'low' 時應有相對應的 class
    const corner = screen.getByTitle("優先級: low");
    expect(corner).toBeInTheDocument();
    expect(corner).toHaveClass("border-t-green-500");
    expect(corner).toHaveClass("border-l-green-500");

    // 測試 priority 不應為透明
    expect(corner).not.toHaveClass("opacity-50");
  });

  it("當 priority 為 'none' 或不存在時不應渲染角標", () => {
    const { rerender } = render(
      <TaskPriorityCorner priority="none" isCompleted={false} />
    );
    // 測試 priority 為 'none' 時不應渲染內容
    expect(screen.queryByTitle(/優先級/)).not.toBeInTheDocument();

    // 測試 priority 不存在時不應渲染內容
    rerender(<TaskPriorityCorner priority={undefined} isCompleted={false} />);
    expect(screen.queryByTitle(/優先級/)).not.toBeInTheDocument();
  });

  it("當 isCompleted 為 true 時角標應具有透明度", () => {
    render(<TaskPriorityCorner priority="high" isCompleted={true} />);

    // 測試 priority 應為透明
    const corner = screen.getByTitle("優先級: high");
    expect(corner).toBeInTheDocument();
    expect(corner).toHaveClass("opacity-50");
  });
});
