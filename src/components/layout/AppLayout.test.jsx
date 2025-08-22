import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  createMemoryRouter,
  RouterProvider,
  useOutletContext,
} from "react-router-dom";
import AppLayout from "./AppLayout";

vi.mock("../common/AppSideBar", () => ({
  default: ({ isMobileOpen }) => (
    <aside data-testid="sidebar" data-is-open={isMobileOpen}>
      SideBar
    </aside>
  ),
}));

vi.mock("../common/AppBottomNav", () => ({
  default: () => <nav data-testid="bottom-nav">BottomNav</nav>,
}));

const FakeLayoutWithButton = () => {
  const { toggleSideBar } = useOutletContext();
  return (
    <div>
      <p>Layout 內容</p>
      <button onClick={toggleSideBar}>Layout 中的 SideBar 開關鈕</button>
    </div>
  );
};

const testRouter = createMemoryRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <FakeLayoutWithButton />,
      },
    ],
  },
]);

describe("AppLayout 整合測試", () => {
  it("應正確渲染預設 UI (手機模式)，側邊欄應為關閉", () => {
    render(<RouterProvider router={testRouter} />);

    // 測試核心元件是否存在
    const sidebar = screen.getByTestId("sidebar");
    expect(sidebar).toBeInTheDocument();
    expect(screen.getByTestId("bottom-nav")).toBeInTheDocument();
    expect(screen.getByText("Layout 內容")).toBeInTheDocument();

    // 測試 SideBar 的初始狀態
    expect(sidebar).toHaveAttribute("data-is-open", "false");

    // 測試遮罩層預設是否 "不存在"
    expect(screen.queryByTestId("dark-mock")).not.toBeInTheDocument();
  });

  it("子頁面中的按鈕應能成功觸發 toggleSideBar 並打開側邊欄", async () => {
    const user = userEvent.setup();
    render(<RouterProvider router={testRouter} />);

    const sidebar = screen.getByTestId("sidebar");
    const toggleButton = screen.getByRole("button", {
      name: "Layout 中的 SideBar 開關鈕",
    });

    // 測試 SideBar 初始狀態應為關閉
    expect(sidebar).toHaveAttribute("data-is-open", "false");

    await user.click(toggleButton);

    // 測試 SideBar 狀態應更改為 true
    expect(sidebar).toHaveAttribute("data-is-open", "true");
  });

  it("點擊遮罩層應能關閉側邊欄", async () => {
    const user = userEvent.setup();
    render(<RouterProvider router={testRouter} />);

    const sidebar = screen.getByTestId("sidebar");
    const toggleButton = screen.getByRole("button", {
      name: "Layout 中的 SideBar 開關鈕",
    });

    // 測試點擊按鈕後遮罩層會出現
    await user.click(toggleButton);
    expect(sidebar).toHaveAttribute("data-is-open", "true");

    const overlay = screen.getByTestId("dark-overlay");
    expect(overlay).toBeInTheDocument();

    // 測試點擊遮罩層後 SideBar 的 prop 變回 false，且遮罩層消失
    await user.click(overlay);
    expect(sidebar).toHaveAttribute("data-is-open", "false");
    expect(overlay).not.toBeInTheDocument();
  });
});
