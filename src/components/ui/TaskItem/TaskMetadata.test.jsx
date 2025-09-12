import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskMetadata from "./TaskMetadata";
import { formatInTimeZone } from "date-fns-tz";

vi.mock("@fortawesome/react-fontawesome", () => ({
  FontAwesomeIcon: (props) => (
    <i data-testid={props["data-testid"]} className={props.className}></i>
  ),
}));

describe("TaskMetadata 單元測試", () => {
  const defaultProps = {
    pName: "任務",
    pIcon: "folder",
    pBgColor: "bg-blue-100",
    pColor: "text-blue-500",
    estimated: 0,
    completed: 0,
    remind: null,
    subTasks: [],
    note: "",
  };

  it("應渲染 project 名稱和圖標", () => {
    // 測試是否正確選染
    render(<TaskMetadata {...defaultProps} />);
    expect(screen.getByText("任務")).toBeInTheDocument();
    expect(screen.getByTestId("icon-folder")).toBeInTheDocument();
    expect(screen.getByTitle("主題: 任務")).toBeInTheDocument();
  });

  it("點擊 project 按鈕時應有相對應的事件", async () => {
    const user = userEvent.setup();
    const mockOnClick = vi.fn();
    render(
      <div onClick={mockOnClick}>
        <TaskMetadata {...defaultProps} />
      </div>
    );
    const projectButton = screen.getByTitle("主題: 任務");
    await user.click(projectButton);

    // 測試外層的 onClick 不應被觸發
    expect(mockOnClick).not.toHaveBeenCalled();
  });

  it("當 estimated > 0 時應顯示番茄鐘標籤", () => {
    render(<TaskMetadata {...defaultProps} estimated={5} completed={2} />);
    // 測試應顯示 title
    expect(screen.getByTitle("番茄鐘進度: 2 / 5")).toBeInTheDocument();

    // 測試應顯示大於4個番茄鐘的顯示方式
    expect(screen.getByTestId("icon-clock-single")).toBeInTheDocument();
    expect(screen.getByText("2/5")).toBeInTheDocument();
  });

  it("當 estimated > 0 且 <= 4 時應顯示數字（手機模式）", () => {
    render(<TaskMetadata {...defaultProps} estimated={3} completed={1} />);

    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: 400,
    });

    const mobileDiv = screen.getByTestId("icon-clock-mobile").closest("div");
    const desktopDiv = screen
      .queryByTestId("icon-clock-desktop-0")
      ?.closest("div");

    // 測試手機 div 應有 sm:hidden 的 class
    expect(mobileDiv).toBeInTheDocument();
    expect(mobileDiv).toHaveClass("sm:hidden");

    // 測試電腦 div 應有 hidden 的 class
    expect(desktopDiv).toBeInTheDocument();
    expect(desktopDiv).toHaveClass("hidden");

    // 測試應以數字表示番茄鐘的顯示方式
    expect(screen.getByTestId("icon-clock-mobile")).toBeInTheDocument();
    expect(screen.getByText("1/3")).toBeInTheDocument();
  });

  it("當 estimated > 0 且 <= 4 時應顯示圖示進度條（桌面模式）", () => {
    render(<TaskMetadata {...defaultProps} estimated={3} completed={1} />);

    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: 768,
    });

    const mobileDiv = screen.getByTestId("icon-clock-mobile").closest("div");
    const desktopDiv = screen
      .getByTestId("icon-clock-desktop-0")
      .closest("div");

    // 測試手機 div 應有 sm:hidden 的 class
    expect(mobileDiv).toBeInTheDocument();
    expect(mobileDiv).toHaveClass("sm:hidden");

    // 測試電腦 div 應有 sm:flex 的 class
    expect(desktopDiv).toBeInTheDocument();
    expect(desktopDiv).toHaveClass("sm:flex");

    // 測試應顯示數個番茄鐘的顯示方式
    expect(screen.getByTestId("icon-clock-desktop-0")).toHaveClass(
      "text-red-500"
    );
    expect(screen.getByTestId("icon-clock-desktop-1")).toHaveClass(
      "text-red-200"
    );
    expect(screen.getByTestId("icon-clock-desktop-2")).toHaveClass(
      "text-red-200"
    );
  });

  it("當 remind 存在時應顯示提醒標籤", () => {
    const now = new Date();
    const mockRemind = now.toISOString();
    render(<TaskMetadata {...defaultProps} remind={mockRemind} />);

    // 測試應有 remind 屬性相對應的圖標與內容
    expect(screen.getByTestId("icon-bell")).toBeInTheDocument();
    expect(
      screen.getByText(formatInTimeZone(now, "UTC", "HH:mm"))
    ).toBeInTheDocument();
    expect(
      screen.getByTitle(`提醒於 ${formatInTimeZone(now, "UTC", "p")}`)
    ).toBeInTheDocument();
  });

  it("當 subTasks 存在且非空時應顯示子任務圖示", () => {
    render(
      <TaskMetadata {...defaultProps} subTasks={[{ id: 1 }, { id: 2 }]} />
    );

    // 測試應有 subTasks 屬性相對應的圖標與內容
    expect(screen.getByTestId("icon-list-check")).toBeInTheDocument();
    expect(screen.getByTitle("有 2 個子任務")).toBeInTheDocument();
  });

  it("當 note 存在時應顯示備註圖示", () => {
    render(<TaskMetadata {...defaultProps} note="一些備註內容" />);

    // 測試應有 note 屬性相對應的圖標與內容
    expect(screen.getByTestId("icon-file-lines")).toBeInTheDocument();
    expect(screen.getByTitle("有備註")).toBeInTheDocument();
  });

  it("當沒有番茄鐘、提醒、子任務和備註時，只顯示專案名稱", () => {
    render(<TaskMetadata {...defaultProps} />);

    // 測試除了 project 屬性外不應渲染其他屬性的內容
    expect(screen.getByText("任務")).toBeInTheDocument();
    expect(screen.queryByTitle(/番茄鐘進度/)).not.toBeInTheDocument();
    expect(screen.queryByTestId("icon-bell")).not.toBeInTheDocument();
    expect(screen.queryByTestId("icon-list-check")).not.toBeInTheDocument();
    expect(screen.queryByTestId("icon-file-lines")).not.toBeInTheDocument();
  });
});
