// 輸出口 全局導覽Layout
import { Outlet } from "react-router-dom";
import BottomNav from "./BottomNav";
import SideBar from "./SideBar";

export default function Layout() {
  return (
    <div className="flex flex-col h-screen md:flex-row">
      {/* 側邊導覽列 SideBar (電腦模式) */}
      <div className="hidden md:block">
        <SideBar />
      </div>
      {/* 主要內容 MainContent (各分頁Pages) */}
      <div className="flex-1 overflow-y-auto pb-16 md:pb-0 bg-gray-300">
        <Outlet />
      </div>
      {/* 底部導覽欄 BottomNav (手機模式) */}
      <div className="block md:hidden">
        <BottomNav />
      </div>
    </div>
  );
}
