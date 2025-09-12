import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import TaskActions from "./TaskActions";
import { formatInTimeZone } from "date-fns-tz";

vi.mock("@fortawesome/react-fontawesome", () => ({
  FontAwesomeIcon: (props) => {
    return <i data-testid={`icon-${props.icon}`} />;
  },
}));

describe("TaskActions 單元測試", () => {
  it("當 isCompleted 為 false 時應渲染開始番茄鐘按鈕", () => {
    render(<TaskActions dueDate={null} isCompleted={false} />);

    // 測試應渲染 RoundBtn 並有對應的 icon
    const playButton = screen.getByRole("button", {
      name: "開始番茄鐘",
    });
    expect(playButton).toBeInTheDocument();
    expect(screen.getByTestId("icon-play")).toBeInTheDocument();
  });

  it("當 isCompleted 為 true 時不應渲染開始番茄鐘按鈕", () => {
    render(<TaskActions dueDate={null} isCompleted={true} />);

    // 測試不應渲染 RoundBtn
    expect(screen.queryByTestId("icon-play")).not.toBeInTheDocument();
  });

  it("當 dueDate 存在時應渲染截止日期", () => {
    const mockDueDate = new Date(2023, 10, 15);
    render(
      <TaskActions dueDate={mockDueDate.toISOString()} isCompleted={false} />
    );

    // 測試應渲染 dueDate 內容
    expect(
      screen.getByText(formatInTimeZone(mockDueDate, "UTC", "M月d日"))
    ).toBeInTheDocument();
  });

  it("當 dueDate 不存在時不應渲染截止日期", () => {
    render(<TaskActions dueDate={null} isCompleted={false} />);

    // 測試不應渲染 dueDate 內容
    expect(screen.queryByText(/月.日/)).not.toBeInTheDocument();
  });

  it("當同時有番茄鐘按鈕和截止日期時應同時顯示", () => {
    const mockDueDate = new Date(2023, 11, 25);
    render(
      <TaskActions dueDate={mockDueDate.toISOString()} isCompleted={false} />
    );

    // 測試應正常渲染兩者的內容
    expect(screen.getByTestId("icon-play")).toBeInTheDocument();
    expect(
      screen.getByText(formatInTimeZone(mockDueDate, "UTC", "M月d日"))
    ).toBeInTheDocument();
  });

  //   it("點擊開始番茄鐘按鈕時，如果 onClick 存在應該被調用", async () => {
  //     render(<TaskActions dueDate={null} isCompleted={false} />);

  //     const playButton = screen.getByRole("button", { name: "開始番茄鐘" });

  //     // 測試應有 onClick 屬性，並傳入正確值
  //     expect(playButton).toHaveProperty("onclick");
  //     expect(typeof playButton.onclick).toBe("function");
  //   });
});
