// AppLayout 子元件 側邊導覽列
import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import cn from "../../utils/cn";
import "../../utils/fontawesome";

// ui components
import AppNavLink from "../ui/AppNavLink";
import NavFolder from "../ui/NavFolder";
import RoundBtn from "../ui/RoundBtn";

// { path, icon, iconSize = "xl", label }
const NavItems = [
  { path: "/view/today", icon: "sun", label: "今日" },
  { path: "/view/upcoming", icon: "cloud-sun", label: "將來" },
  {
    path: "/view/this-week",
    icon: "calendar-week",
    label: "本週",
  },
];

// 未來會更改成動態
const PersonalItems = [
  {
    path: "/project/personal/a",
    icon: "circle",
    label: "我的學習歷程",
  },
];

// 未來會更改成動態
const TeamItems = [
  { path: "/project/team/b", icon: "circle", label: "公司專案" },
];

export default function SideBar({ isMobileOpen, onNotificationClick }) {
  const [isFolderOpen, setIsFolderOpen] = useState({
    personal: true,
    team: true,
  });

  const handleFolderToggle = (folderKey) => {
    setIsFolderOpen((prev) => ({
      ...prev,
      [folderKey]: !prev[folderKey],
    }));
  };

  return (
    <aside
      data-testid="sidebar"
      className={cn(
        // 通用樣式
        "absolute inset-y-0 left-0 flex flex-col h-full w-64 border-r border-background-200 bg-background-white shadow-md",
        // 動畫效果
        "transform transition-transform duration-200 ease-in-out",
        // 桌面版的靜態樣式
        "md:static md:translate-x-0",
        // 手機版的動態樣式：根據 isMobileOpen 決定位置
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      {/* Header: 使用者資訊 & 通知 */}
      <div className="flex items-center justify-between gap-4 pr-4 py-2 shadow-md">
        {/* 使用者資訊 */}
        <Link
          to="/account"
          className="flex w-full items-center gap-2 px-4 py-3"
        >
          <FontAwesomeIcon icon="user" size="lg" fixedWidth />
          <span className="text-xs font-semibold">使用者</span>
        </Link>
        {/* 通知 */}
        <RoundBtn
          icon="bell"
          onClick={onNotificationClick}
          showBadge={false} // 未來會更改成動態
          size="md"
          aria-label="查看通知"
        />
      </div>

      {/* 導覽列 */}
      <nav className="flex flex-col">
        <div className="flex flex-col gap-1 border-b border-background-200">
          {NavItems.map((item) => (
            <AppNavLink
              key={item.path}
              path={item.path}
              icon={item.icon}
              label={item.label}
            />
          ))}
        </div>
        <NavFolder
          title="個人"
          folderKey="personal"
          folderPath="/project/personal"
          icon="user"
          items={PersonalItems}
          isOpen={isFolderOpen.personal}
          onToggle={handleFolderToggle}
        />
        <NavFolder
          title="團隊"
          folderKey="team"
          folderPath="/project/team"
          icon="users"
          items={TeamItems}
          isOpen={isFolderOpen.team}
          onToggle={handleFolderToggle}
        />
      </nav>

      {/* Footer: 行事曆 & 設定 */}
      <nav className="flex flex-col mt-auto w-64 gap-1 border-t border-background-200">
        {/* 已完成 */}
        <AppNavLink path="/view/done" icon="check" label="已完成" />

        {/* 行事曆 */}
        <AppNavLink path="calendar" icon="calendar" label="行事曆" />

        {/* 設定 */}
        <div className="border-t border-background-200 shadow-inner">
          <AppNavLink path="/settings" icon="gear" label="設定" />
        </div>
      </nav>
    </aside>
  );
}
