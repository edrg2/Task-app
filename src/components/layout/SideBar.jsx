// Layout 子元件 側邊導覽列
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../utils/fontawesome";

// ui components
import NavLinkField from "../ui/NavLinkField";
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

export default function SideBar({ onNotificationClick }) {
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
    <aside className="flex flex-col h-full w-64 bg-white border-r border-gray-200 shadow-md">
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
        <div className="flex flex-col gap-1 border-b border-gray-200">
          {NavItems.map((item) => (
            <NavLinkField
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
      <nav className="flex flex-col mt-auto w-64 gap-1 border-t border-gray-200">
        {/* 已完成 */}
        <NavLinkField path="/view/done" icon="check" label="已完成" />

        {/* 行事曆 */}
        <NavLinkField path="calendar" icon="calendar" label="行事曆" />

        {/* 設定 */}
        <div className="border-t border-gray-200 shadow-inner">
          <NavLinkField path="/settings" icon="gear" label="設定" />
        </div>
      </nav>
    </aside>
  );
}
