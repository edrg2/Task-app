import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import AppNavLink from "./AppNavLink";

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

describe("AppNavLink 元件測試", () => {
  const defaultProps = {
    path: "/home",
    icon: "home",
    label: "首頁",
  };

  it("應正確的渲染 label 與 icon", () => {
    renderWithRouter(<AppNavLink {...defaultProps} />);

    // 測試連結是否存在，並且有正確的文字
    const link = screen.getByRole("link", { name: "首頁" });
    expect(link).toBeInTheDocument();

    // 測試 icon 是否存在
    const icon = screen.getByTestId("icon-home");
    expect(icon).toBeInTheDocument();
  });

  it("當元件未被啟用時，應有預設的 class", () => {
    renderWithRouter(<AppNavLink {...defaultProps} />, {
      initialEntries: ["/other-page"],
    });

    const link = screen.getByRole("link");

    // 測試 class 是否正確
    expect(link).toHaveClass("text-textcolor");
    expect(link).not.toHaveClass("bg-primary", "text-background");
  });

  it("當元件被啟用時，應有相應的啟用 class", () => {
    renderWithRouter(<AppNavLink {...defaultProps} />, {
      initialEntries: ["/home"],
    });

    const link = screen.getByRole("link");

    // 測試 class 是否正確
    expect(link).toHaveClass("bg-primary", "text-background");
    expect(link).not.toHaveClass("text-textcolor");
  });

  it("應正確合併自訂的 className", () => {
    renderWithRouter(<AppNavLink {...defaultProps} className="custom-class" />);

    // 測試加入新 class 的同時，保留原本的 class
    const link = screen.getByRole("link");
    expect(link).toHaveClass("custom-class");
    expect(link).toHaveClass("flex", "items-center");
  });
});
