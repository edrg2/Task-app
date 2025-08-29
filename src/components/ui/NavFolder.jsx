// SideBar資料夾 (含 AppNavLink RoundBtn )
import { memo } from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion, AnimatePresence } from "framer-motion";
import "../../utils/fontawesome";
import cn from "../../utils/cn";

// ui components
import AppNavLink from "./AppNavLink";
import RoundBtn from "./RoundBtn";

export default memo(function NavFolder({
  title,
  folderKey,
  folderPath,
  icon,
  items,
  isOpen,
  onToggle,
  ...rest
}) {
  return (
    <div className="flex flex-col gap-1 border-b border-background-200">
      <div className="relative">
        {/* 主要導覽按鈕 */}
        <NavLink
          to={folderPath}
          end={true}
          className={({ isActive }) =>
            cn(
              "flex w-full items-center gap-2 px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200 pr-10", // pr-10 為按鈕留出空間
              isActive
                ? "bg-primary text-background"
                : "text-textcolor hover:bg-background-200"
            )
          }
        >
          {({ isActive }) => (
            <>
              <FontAwesomeIcon
                icon={icon}
                size="xl"
                data-testid={`icon-${icon}`}
                fixedWidth
              />
              <span className="text-sm">{title}</span>

              {/* 動態顯示按鈕 */}
              <RoundBtn
                icon={isOpen ? "chevron-up" : "chevron-down"}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onToggle(folderKey);
                }}
                size="sm"
                aria-label={`${title}資料夾 ${isOpen ? "已展開" : "已收合"}`}
                className={cn(
                  "absolute right-2 top-1/2 -translate-y-1/2",
                  isActive
                    ? "text-background hover:text-background hover:bg-background/20"
                    : "text-textcolor-light hover:bg-background-300"
                )}
              />
            </>
          )}
        </NavLink>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden flex flex-col gap-1 pl-6 border-l-4 border-blue-500"
          >
            {items.map((item) => (
              <AppNavLink
                key={item.path}
                path={item.path}
                icon={item.icon}
                iconSize="2xs"
                data-testid={`icon-${item.icon}`}
                label={item.label}
                {...rest}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
