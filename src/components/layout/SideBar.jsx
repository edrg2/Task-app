import { Link, NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import clsx from "clsx";
import "./../../libs/fontawesome";

const NavItems = [
  { path: "/today", icon: "sun", label: "今日" },
  { path: "/upcoming", icon: "cloud-sun", label: "將來" },
  { path: "/this-week", icon: "calendar-week", label: "本週" },
];

export default function SideBar() {
  const getNavLinkClass = ({ isActive }) =>
    clsx(
      "flex items-center gap-2 px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200",
      isActive ? "bg-blue-500 text-white" : "text-gray-700 hover:bg-gray-200"
    );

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
            <NavLink key={item.path} to={item.path} className={getNavLinkClass}>
              <FontAwesomeIcon icon={item.icon} size="xl" fixedWidth />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
        <div className="flex flex-col gap-1 border-b border-gray-200">
          <h3>個人</h3>
          <NavLink to="/project" className={getNavLinkClass}>
            <FontAwesomeIcon icon="folder-open" size="xl" fixedWidth />
            <span>我的學習歷程</span>
          </NavLink>
          {/* 新增更多個人類別項目 */}
          <h3>協作</h3>
          <NavLink to="/team-project" className={getNavLinkClass}>
            <FontAwesomeIcon icon="users" size="xl" fixedWidth />
            <span>公司專案</span>
          </NavLink>
          {/* 新增更多協作類別項目 */}
        </div>
      </nav>

      {/* Footer: 行事曆 & 設定 */}
      <nav className="flex flex-col mt-auto w-64 gap-1 shadow-inner border-t border-gray-200">
        {/* 行事曆 */}
        <NavLink to="/calendar" className={getNavLinkClass}>
          <FontAwesomeIcon icon="calendar" size="xl" fixedWidth />
          <span>行事曆</span>
        </NavLink>
        {/* 設定 */}
        <NavLink to="/settings" className={getNavLinkClass}>
          <FontAwesomeIcon icon="gear" size="xl" fixedWidth />
          <span>設定</span>
        </NavLink>
      </nav>
    </aside>
  );
}
