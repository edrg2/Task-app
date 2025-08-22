import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import PageLayout from "./PageLayout";

vi.mock("../common/PageMobileHeader", () => ({
  default: ({ tabs, searchPlaceholder, onSortClick, onFilterClick }) => (
    <div data-testid="pageMobileHeader">
      <span data-tabs={JSON.stringify(tabs)}></span>
      <span data-placeholder={searchPlaceholder}></span>
      <button onClick={onSortClick}>模擬排序按鈕</button>
      <button onClick={onFilterClick}>模擬篩選按鈕</button>
    </div>
  ),
}));

const FackChildPage = () => <div>這是子頁面內容</div>;

const mockPageConfig = {
  tabs: [{ path: "/test", label: "測試tab" }],
  searchPlaceholder: "請在此處搜尋...",
};

const testRouter = createMemoryRouter([
  {
    path: "/",
    element: <PageLayout />,
    handle: { config: mockPageConfig },
    children: [
      {
        index: true,
        element: <FackChildPage />,
      },
    ],
  },
]);

describe("PageLayout 整合測試", () => {
  it("應能從路由的 handle 配置中讀取數據並正確傳遞給 MobileHeader", () => {
    render(<RouterProvider router={testRouter} />);

    // 測試手機版本路由最底的內容是否存在，確保 Outlet 正常運作
    const mobileLayout = screen.getByTestId("mobile-layout");
    expect(
      within(mobileLayout).getByText("這是子頁面內容")
    ).toBeInTheDocument();

    // 測試電腦版本，同上
    const desktopLayout = screen.getByTestId("desktop-layout");
    expect(
      within(desktopLayout).getByText("這是子頁面內容")
    ).toBeInTheDocument();

    // 測試 手機上方工具列 是否被渲染
    const mobileHeader = within(mobileLayout).getByTestId("pageMobileHeader");
    expect(mobileHeader).toBeInTheDocument();

    // 測試 tabs prop 是否被正確傳遞
    const tabsDataElement = mobileHeader.querySelector("[data-tabs]");
    expect(JSON.parse(tabsDataElement.dataset.tabs)).toEqual(
      mockPageConfig.tabs
    );

    // 測試 searchPlaceholder prop 是否被正確傳遞
    const placeholderDataElement =
      mobileHeader.querySelector("[data-placeholder]");
    expect(placeholderDataElement.dataset.placeholder).toBe(
      mockPageConfig.searchPlaceholder
    );
  });

  it("應能將內部的事件處理函式傳遞給子元件", async () => {
    const user = userEvent.setup();
    // spyOn console.log 來驗證函式是否被呼叫
    const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    render(<RouterProvider router={testRouter} />);

    const sortButton = screen.getByRole("button", { name: "模擬排序按鈕" });
    const filterButton = screen.getByRole("button", { name: "模擬篩選按鈕" });

    // 測試 PageLayout 內部定義的 console.log 是否被觸發
    await user.click(sortButton);
    expect(consoleSpy).toHaveBeenCalledWith("彈出 Sort 視窗");

    await user.click(filterButton);
    expect(consoleSpy).toHaveBeenCalledWith("彈出 Filter 視窗");

    // 測試結束後，恢復 console.log 的原始功能
    consoleSpy.mockRestore();
  });
});
