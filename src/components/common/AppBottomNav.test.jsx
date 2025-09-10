import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import AppBottomNav from "./AppBottomNav";

vi.mock("@fortawesome/react-fontawesome", () => ({
  FontAwesomeIcon: (props) => {
    return <i data-testid={`icon-${props.icon}`} />;
  },
}));

const renderWithRouter = (ui, { initialEntries = ["/"] } = {}) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="*" element={ui} />
      </Routes>
    </MemoryRouter>
  );
};

describe("AppBottomNav 元件測試", () => {
  it("應渲染所有 導航連結 與 新增按鈕", () => {
    renderWithRouter(<AppBottomNav />);

    // 測試導航連結
    expect(screen.getByRole("link", { name: "主題" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "首頁" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "行事曆" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "帳戶" })).toBeInTheDocument();

    // 測試新增任務按鈕
    expect(
      screen.getByRole("button", { name: "新增任務" })
    ).toBeInTheDocument();
  });

  it("應在導航欄中間渲染一個空白佔位符", () => {
    renderWithRouter(<AppBottomNav />);

    // 測試空白佔位符是否存在
    const placeholder = screen.getByTestId("nav-placeholder");
    expect(placeholder).toBeInTheDocument();
  });

  it("當在對應路徑的子路由裡，也應保持啟用狀態(end: false)", () => {
    renderWithRouter(<AppBottomNav />, {
      initialEntries: ["/project/some-detail"],
    });

    const projectLink = screen.getByRole("link", { name: "主題" });

    // 測試按鈕是否亮起
    expect(projectLink).toHaveClass("text-primary");
  });

  it("當處於對應路徑時，應有相應的 class", () => {
    renderWithRouter(<AppBottomNav />, { initialEntries: ["/project"] });

    const projectLink = screen.getByRole("link", { name: "主題" });
    const homeLink = screen.getByRole("link", { name: "首頁" });

    // 測試 active 狀態的按鈕是否亮起，不為 active 狀態的反之
    expect(projectLink).toHaveClass("text-primary");
    expect(homeLink).toHaveClass("text-textcolor-light");
  });

  it("當點擊新增按鈕時，應呼叫 onAddTaskClick 函式", async () => {
    const user = userEvent.setup();
    const handleAddTaskClick = vi.fn();

    renderWithRouter(<AppBottomNav onAddTaskClick={handleAddTaskClick} />);

    const addTaskButton = screen.getByRole("button", { name: "新增任務" });
    await user.click(addTaskButton);

    // 測試是否被呼叫了 1 次
    expect(handleAddTaskClick).toHaveBeenCalledTimes(1);
  });
});
