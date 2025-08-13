import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RoundBtn from "./RoundBtn";

vi.mock("@fortawesome/react-fontawesome", () => ({
  FontAwesomeIcon: (props) => {
    return <i data-testid={`icon-${props.icon}`} />;
  },
}));

describe("RoundBtn 元件測試", () => {
  it("應正確的渲染 icon 與預設 props", () => {
    const iconName = "plus";
    render(<RoundBtn icon={iconName} />);

    // 測試 aria-label = "圓形按鈕" 的按鈕是否存在
    const button = screen.getByRole("button", { name: "圓形按鈕" });
    expect(button).toBeInTheDocument();

    // 測試 icon 是否正確
    const icon = screen.getByTestId(`icon-${iconName}`);
    expect(icon).toBeInTheDocument();

    // 測試預設情況下，通知紅點不應存在
    const badge = screen.queryByRole("status", { hidden: true });
    expect(badge).not.toBeInTheDocument();
  });

  it("點擊按鈕後，應正確呼叫 onClick", async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<RoundBtn icon="plus" onClick={handleClick} />);

    const button = screen.getByRole("button");
    await user.click(button);

    // 測試是否被呼叫了 1 次
    expect(handleClick).toBeCalledTimes(1);
  });

  it("應渲染正確的 size 尺寸", () => {
    const { rerender } = render(<RoundBtn icon="plus" size="sm" />);

    // 測試是否為 sm 尺寸
    const buttonSm = screen.getByRole("button");
    expect(buttonSm).toHaveClass("p-1.5");

    // 測試是否為 lg 尺寸
    rerender(<RoundBtn icon="plus" size="lg" />);
    const buttonLg = screen.getByRole("button");
    expect(buttonLg).toHaveClass("p-2.5");
  });

  it("應正確合併自訂的 className", () => {
    render(<RoundBtn icon="plus" className="custom-class" />);

    // 檢查加入新 class 的同時，保留原本的 class
    const button = screen.getByRole("button");
    expect(button).toHaveClass("custom-class");
    expect(button).toHaveClass("inline-flex", "items-center");
  });

  it("當 showBadge 為 true 時，應正確渲染通知紅點", () => {
    render(<RoundBtn showBadge={true} />);

    // 測試通知紅點是否存在
    const badge = screen.getByTestId("notification-badge");
    expect(badge).toBeInTheDocument();
  });

  it("應渲染正確的 aria-label，並在有通知時更新", () => {
    const { rerender } = render(
      <RoundBtn icon="plus" aria-label="新增項目按鈕" />
    );

    // 測試是否有自訂義的 aria-label
    const button = screen.getByRole("button", { name: "新增項目按鈕" });
    expect(button).toBeInTheDocument();

    rerender(
      <RoundBtn icon="plus" aria-label="新增項目按鈕" showBadge={true} />
    );

    // 測試帶有 badge 時的動態 aria-label
    const buttonWithBadge = screen.getByRole("button", {
      name: "新增項目按鈕 (有新通知)",
    });
    expect(buttonWithBadge).toBeInTheDocument();
  });
});
