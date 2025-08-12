import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./../../libs/fontawesome";

// ui components
import NavLinkField from "../ui/NavLinkField";
import NavFolder from "../ui/NavFolder";

const NavItems = [
  { path: "/today", icon: "sun", label: "今日" },
  { path: "/upcoming", icon: "cloud-sun", label: "將來" },
  { path: "/this-week", icon: "calendar-week", label: "本週" },
];

const PersonalItems = [
  { path: "/personal", icon: "circle", label: "我的學習歷程" },
];

const TeamItems = [{ path: "/team", icon: "circle", label: "公司專案" }];

export default function SideBar() {
  const [isFolderOpen, setIsFolderOpen] = useState({
    personal: true,
    team: true,
  });

  const handleFolderToggle = (key) => {
    setIsFolderOpen((prev) => ({
      ...prev,
      [key]: !prev[key],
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
        <button className="relative p-2 rounded-full text-gray-500 cursor-pointer transition-colors duration-200 hover:text-gray-800 hover:bg-gray-200">
          <FontAwesomeIcon icon="bell" size="lg" fixedWidth />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
      </div>

      {/* 導覽列 */}
      <nav className="flex flex-col">
        <div className="flex flex-col gap-1 border-b border-gray-200">
          {NavItems.map((item) => (
            <NavLinkField
              path={item.path}
              icon={item.icon}
              label={item.label}
            />
          ))}
        </div>
        <NavFolder
          title="個人"
          folderKey="personal"
          icon="user"
          items={PersonalItems}
          isOpen={isFolderOpen.personal}
          onToggle={handleFolderToggle}
        />
        <NavFolder
          title="團隊"
          folderKey="team"
          icon="users"
          items={TeamItems}
          isOpen={isFolderOpen.team}
          onToggle={handleFolderToggle}
        />
      </nav>

      {/* Footer: 行事曆 & 設定 */}
      <nav className="flex flex-col mt-auto w-64 gap-1 shadow-inner border-t border-gray-200">
        {/* 行事曆 */}
        <NavLinkField path="/calendar" icon="calendar" label="行事曆" />
        <NavLinkField path="/settings" icon="gear" label="設定" />
      </nav>
    </aside>
  );
}
