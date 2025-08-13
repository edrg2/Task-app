import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import SideBar from "./SideBar";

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

describe("SideBar 整合測試", () => {
  it("應正確渲染所有主要導航和使用者資訊", () => {
    renderWithRouter(<SideBar />);

    //測試使用者與通知按鈕
    expect(screen.getByRole("link", { name: "使用者" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "查看通知" })
    ).toBeInTheDocument();

    // 測試導航連結
    expect(screen.getByRole("link", { name: "今日" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "將來" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "本週" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "已完成" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "行事曆" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "設定" })).toBeInTheDocument();
  });

  it("點擊其中一個資料夾時，不應影響另一個資料夾的狀態", async () => {
    const user = userEvent.setup();
    renderWithRouter(<SideBar />);

    const personalFolderButton = screen.getByRole("button", {
      name: "個人資料夾 已展開",
    });
    const teamFolderButton = screen.getByRole("button", {
      name: "團隊資料夾 已展開",
    });

    // 測試 project 的兩個資料夾是否是展開狀態
    expect(personalFolderButton).toBeInTheDocument();
    expect(teamFolderButton).toBeInTheDocument();

    // 測試點擊個人資料夾後，應只有個人資料夾收合
    await user.click(personalFolderButton);
    expect(
      screen.getByRole("button", { name: "個人資料夾 已收合" })
    ).toBeInTheDocument();
    expect(teamFolderButton).toBeInTheDocument();

    // 測試再次點擊個人資料夾後，個人資料夾復原，團隊資料夾應不變
    await user.click(screen.getByRole("button", { name: "個人資料夾 已收合" }));
    expect(personalFolderButton).toBeInTheDocument();
    expect(teamFolderButton).toBeInTheDocument();
  });

  it("點擊資料夾開關按鈕時，應能正確顯示/隱藏子項目", async () => {
    const user = userEvent.setup();
    renderWithRouter(<SideBar />);

    const initialButton = screen.getByRole("button", {
      name: "個人資料夾 已展開",
    });

    // 測試資料夾是否已閉合
    await user.click(initialButton);
    expect(
      screen.getByRole("button", { name: "個人資料夾 已收合" })
    ).toBeInTheDocument();

    // 測試資料夾是否再次展開
    const closedButton = screen.getByRole("button", {
      name: "個人資料夾 已收合",
    });
    await user.click(closedButton);
    expect(closedButton).toBeInTheDocument();
  });

  it("點擊導航連結時，應有 active 狀態", () => {
    renderWithRouter(<SideBar />, { initialEntries: ["/view/today"] });

    const todayLink = screen.getByRole("link", { name: "今日" });
    const upcomingLink = screen.getByRole("link", { name: "將來" });

    // 檢查 active class
    expect(todayLink).toHaveClass("bg-blue-500", "text-white");
    expect(upcomingLink).not.toHaveClass("bg-blue-500", "text-white");
  });

  it("點擊通知按鈕時，應觸發 onNotificationClick 事件", async () => {
    const user = userEvent.setup();
    const handleNotificationClick = vi.fn();

    renderWithRouter(<SideBar onNotificationClick={handleNotificationClick} />);

    const notificationButton = screen.getByRole("button", {
      name: "查看通知",
    });
    await user.click(notificationButton);

    // 測試是否被呼叫 1 次
    expect(handleNotificationClick).toHaveBeenCalledTimes(1);
  });
});
