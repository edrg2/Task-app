// 輸出口 全局導覽Layout
import { useState } from "react";
import { Outlet } from "react-router-dom";
import BottomNav from "../common/AppBottomNav";
import SideBar from "../common/AppSideBar";

export default function Layout() {
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);
  const toggleSideBar = () => setIsSideBarOpen((prev) => !prev);
  const closeSideBar = () => setIsSideBarOpen(false);

  const outletContext = {
    toggleSideBar: toggleSideBar,
  };

  return (
    <div className="relative flex flex-col h-screen md:flex-row">
      {/* 側邊導覽列 SideBar (電腦模式) */}
      <div className="z-50">
        <SideBar isMobileOpen={isSideBarOpen} />
      </div>

      {/* Overlay 遮罩 */}
      {isSideBarOpen && (
        <div
          onClick={closeSideBar}
          className="fixed inset-0 z-40 bg-background-black/70 md:hidden"
          aria-hidden="true"
          data-testid="dark-overlay"
        />
      )}

      {/* 主要內容 MainContent (各分頁Layouts & Pages) */}
      <div className="flex-1 overflow-y-auto pb-16 md:pb-0 bg-background-cool">
        <Outlet context={outletContext} />
      </div>

      {/* 底部導覽欄 BottomNav (手機模式) */}
      <div className="block md:hidden z-30">
        <BottomNav />
      </div>
    </div>
  );
}
