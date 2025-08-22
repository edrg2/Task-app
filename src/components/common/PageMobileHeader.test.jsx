import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import PageMobileHeader from "./PageMobileHeader";

vi.mock("@fortawesome/react-fontawesome", () => ({
  FontAwesomeIcon: (props) => {
    return <i data-testid={`icon-${props.icon}`} />;
  },
}));

vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
  },
}));

const mockToggleSideBar = vi.fn();
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useOutletContext: () => ({ toggleSideBar: mockToggleSideBar }),
  };
});

const renderInRouter = (props) => {
  return render(
    <MemoryRouter>
      <PageMobileHeader {...props} />
    </MemoryRouter>
  );
};

describe("PageMobileHeader 整合測試", () => {
  const mockProps = {
    tabs: [
      { path: "/view/today", label: "今日" },
      { path: "/view/upcoming", label: "將來" },
      { path: "/view/this-week", label: "本周" },
    ],
    onSearch: vi.fn(),
    searchPlaceholder: "搜尋測試...",
    onSortClick: vi.fn(),
    onFilterClick: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("應正確渲染預設模式 UI", () => {
    renderInRouter(mockProps);

    // 測試漢堡選單是否存在
    expect(
      screen.getByRole("button", { name: "打開主選單" })
    ).toBeInTheDocument();

    // 測試 Tabs 是否根據 props 渲染
    expect(screen.getByRole("link", { name: "今日" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "將來" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "本周" })).toBeInTheDocument();

    // 測試開始搜尋按鈕是否存在
    expect(
      screen.getByRole("button", { name: "開始搜尋" })
    ).toBeInTheDocument();

    // 測試搜尋框應為 "不存在"
    expect(
      screen.queryByPlaceholderText("搜尋測試...")
    ).not.toBeInTheDocument();
  });

  it("點擊漢堡選單按鈕應呼叫 toggleSideBar", async () => {
    const user = userEvent.setup();
    renderInRouter(mockProps);

    const menuButton = screen.getByRole("button", { name: "打開主選單" });
    await user.click(menuButton);

    expect(mockToggleSideBar).toHaveBeenCalledTimes(1);
  });

  describe("搜尋模式下的互動", () => {
    const setupSearchMode = async () => {
      const user = userEvent.setup();
      renderInRouter(mockProps);

      const searchButton = screen.getByRole("button", { name: "開始搜尋" });
      await user.click(searchButton);
      return { user };
    };

    it("點擊開始搜尋按鈕後，應切換到搜尋模式 UI", async () => {
      await setupSearchMode();

      // 測試 返回按鈕 與 input 是否存在
      expect(
        screen.getByRole("button", { name: "返回導覽" })
      ).toBeInTheDocument();
      expect(screen.getByPlaceholderText("搜尋測試...")).toBeInTheDocument();

      // 測試 排序 和 篩選 按鈕是否存在
      expect(
        screen.getByRole("button", { name: "排序選單" })
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "篩選選單" })
      ).toBeInTheDocument();

      // 測試  開始搜尋 按鈕是否已更改為 執行搜尋 按鈕
      expect(
        screen.getByRole("button", { name: "執行搜尋" })
      ).toBeInTheDocument();

      // 測試 Tabs 應為 "不存在"
      expect(
        screen.queryByRole("link", { name: "今日" })
      ).not.toBeInTheDocument();
    });

    it("輸入文字並按下 Enter 鍵，應呼叫 onSearch", async () => {
      const { user } = await setupSearchMode();
      const input = screen.getByPlaceholderText("搜尋測試...");

      await user.type(input, "我的任務{enter}");

      expect(mockProps.onSearch).toHaveBeenCalledTimes(1);
      expect(mockProps.onSearch).toHaveBeenCalledWith("我的任務");
    });

    it("點擊排序和篩選按鈕，應呼叫對應的 props 函式", async () => {
      const { user } = await setupSearchMode();

      const sortButton = screen.getByRole("button", { name: "排序選單" });
      const filterButton = screen.getByRole("button", { name: "篩選選單" });

      // 測試個按鈕是否呼叫 prop 函式
      await user.click(sortButton);
      expect(mockProps.onSortClick).toHaveBeenCalledTimes(1);

      await user.click(filterButton);
      expect(mockProps.onFilterClick).toHaveBeenCalledTimes(1);
    });

    it("在搜尋模式下點擊返回按鈕，應能切換回導覽模式", async () => {
      const { user } = await setupSearchMode();
      const backButton = screen.getByRole("button", { name: "返回導覽" });

      await user.click(backButton);

      // 測試是否在次渲染預設模式 UI
      expect(
        screen.getByRole("button", { name: "打開主選單" })
      ).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "今日" })).toBeInTheDocument();
    });
  });
});
