import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="flex h-screen">
      {/* 側邊導航 SideBar (電腦模式) */}
      <div className="hidden md:block"></div>
      {/* 主要內容 MainContent (各分頁Pages) */}
      <div className="flex-1 overflow-y-auto pb-16 md:pb-0">
        <Outlet />
      </div>
      {/* 底部導航 BottomNav (手機模式) */}
      <div className="block md:hidden"></div>
    </div>
  );
}
