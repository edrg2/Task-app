// Layout 子元件 底部導覽欄
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../utils/fontawesome";
import clsx from "clsx";

const navItems = [
  {
    path: "/project",
    icon: "folder-open",
    label: "主題",
  },
  { path: "/view", icon: "home", label: "首頁" },
  null,
  { path: "/calendar", icon: "calendar", label: "行事曆" },
  { path: "/account", icon: "user", label: "帳戶" },
];

export default function BottomNav({ onAddTaskClick }) {
  const getNavLinkClass = ({ isActive }) =>
    clsx(
      "flex flex-col items-center justify-center gap-1 transition-colors duration-200 border-radius-xl",
      isActive ? "text-blue-500" : "text-gray-500 hover:text-blue-600"
    );

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 h-16">
      {/*  新增任務 按鈕 */}
      <button
        type="button"
        onClick={onAddTaskClick}
        aria-label="新增任務"
        className={clsx(
          // 定位 class
          "absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/3",
          // 按鈕樣式 class
          "flex h-16 w-16 items-center justify-center rounded-full bg-blue-500 text-white shadow-lg",
          // 動畫效果 class
          "transition-transform duration-300 ease-in-out hover:scale-110 hover:bg-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-300"
        )}
      >
        <FontAwesomeIcon icon="plus" size="2x" fixedWidth />
      </button>

      {/* 底部導航欄 */}
      <nav className="relative h-full bg-white/60 backdrop-blur-xs">
        <div className="grid grid-cols-5 h-full px-4">
          {navItems.map((item, index) => {
            if (!item) {
              return (
                <div
                  key={index}
                  className="flex-1"
                  data-testid="nav-placeholder"
                ></div>
              );
            }

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={false}
                className={getNavLinkClass}
              >
                <FontAwesomeIcon icon={item.icon} size="2x" fixedWidth />
                <span className="text-xs">{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
