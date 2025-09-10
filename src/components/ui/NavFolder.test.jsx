import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import NavFolder from "./NavFolder";

vi.mock("@fortawesome/react-fontawesome", () => ({
  FontAwesomeIcon: (props) => {
    return <i data-testid={`icon-${props.icon}`} />;
  },
}));

vi.mock("framer-motion", () => ({
  AnimatePresence: ({ children }) => <>{children}</>,
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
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

describe("NavFolder 元件整合測試", () => {
  const mockItems = [
    { path: "/test/one", icon: "sun", label: "Test1" },
    { path: "/test/two", icon: "cloud-sun", label: "Test2" },
  ];

  const defaultProps = {
    title: "我的測試",
    folderKey: "test",
    folderPath: "/test",
    icon: "folder",
    items: mockItems,
    ontoggle: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks;
  });

  it("當資料夾關閉時，應正確渲染且不顯示子項目", () => {
    renderWithRouter(<NavFolder {...defaultProps} isOpen={false} />);

    // 測試 title 和 資料夾 icon
    expect(screen.getByText("我的測試")).toBeInTheDocument();
    expect(screen.getByTestId("icon-folder")).toBeInTheDocument();

    // 測試開關按鈕是否 "已收合"
    const mainLink = screen.getByRole("link", { name: "我的測試" });
    const toggleButton = within(mainLink).getByRole("button");
    expect(toggleButton).toHaveAttribute("aria-label", "我的測試資料夾 已收合");

    // 測試子項目 "不應存在" 於畫面上
    expect(screen.queryByText("Test1")).not.toBeInTheDocument();
    expect(screen.queryByText("Test2")).not.toBeInTheDocument();
  });

  it("當資料夾開啟時，應顯示所有子項目", () => {
    renderWithRouter(<NavFolder {...defaultProps} isOpen={true} />);

    // 測試開關按鈕是否為 "已展開"
    const mainLink = screen.getByRole("link", { name: "我的測試" });
    const toggleButton = within(mainLink).getByRole("button");
    expect(toggleButton).toHaveAttribute("aria-label", "我的測試資料夾 已展開");

    // 測試子項目 "應存在" 於畫面上
    expect(screen.getByText("Test1")).toBeInTheDocument();
    expect(screen.getByText("Test2")).toBeInTheDocument();
  });

  it("點擊開關按鈕時，應呼叫 onToggle 並傳遞正確的 folderKey", async () => {
    const user = userEvent.setup();
    const handleToggle = vi.fn();

    renderWithRouter(
      <NavFolder {...defaultProps} isOpen={false} onToggle={handleToggle} />
    );

    const mainLink = screen.getByRole("link", { name: "我的測試" });
    const toggleButton = within(mainLink).getByRole("button");

    await user.click(toggleButton);

    // 測試 onToggle 是否被呼叫，並且帶有正確的參數
    expect(handleToggle).toHaveBeenCalledTimes(1);
    expect(handleToggle).toHaveBeenCalledWith("test");
  });

  it("當主連結未被啟用時，應有預設的 class", () => {
    renderWithRouter(<NavFolder {...defaultProps} isOpen={false} />, {
      initialEntries: ["/other-page"],
    });

    // 測試
    const mainLink = screen.getByRole("link", { name: "我的測試" });
    expect(mainLink).toHaveClass("text-textcolor");
    expect(mainLink).not.toHaveClass("bg-primary", "text-background");
  });

  it("當主 Link 被啟用時，應有相應的啟用 class", () => {
    renderWithRouter(<NavFolder {...defaultProps} isOpen={false} />, {
      initialEntries: ["/test"],
    });

    // 測試
    const mainLink = screen.getByRole("link", { name: "我的測試" });
    expect(mainLink).toHaveClass("bg-primary", "text-background");
    expect(mainLink).not.toHaveClass("text-textcolor");
  });
});
