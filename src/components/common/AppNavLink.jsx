// 全域 NavLink 按鈕 ( iconSize 與 className 含預設樣式 )
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import cn from "../../utils/cn";
import "../../utils/fontawesome";

const variants = {
  // SideBar 樣式
  sideBar: {
    base: "flex items-center gap-2 px-4 py-3 rounded-md text-sm font-medium",
    active: "bg-blue-500 text-white",
    inactive: "text-gray-700 hover:bg-gray-200",
  },
  // BottomNav 樣式
  bottomNav: {
    base: "flex flex-col items-center justify-center gap-1 border-radius-xl",
    active: "text-blue-500",
    inactive: "text-gray-500 hover:text-blue-600",
  },
  // MobileHeader Tabs 樣式
  mobileTab: {
    base: "flex-1 py-3 px-2 text-center text-sm font-medium",
    active: "border-b-2 border-blue-500 text-blue-600",
    inactive: "text-gray-500 hover:text-gray-700",
  },
};

export default function AppNavLink({
  path,
  variant,
  icon,
  iconSize = "xl",
  label,
  end = true,
  className,
}) {
  const selectedVariant = variants[variant] || variants.sideBar;

  const NavLinkClass = ({ isActive }) =>
    cn(
      " transition-colors duration-200",
      selectedVariant.base,
      isActive ? selectedVariant.active : selectedVariant.inactive,
      className
    );

  return (
    <NavLink to={path} end={end} className={NavLinkClass}>
      {icon && (
        <FontAwesomeIcon
          icon={icon}
          size={iconSize}
          data-testid={`icon-${icon}`}
          fixedWidth
        />
      )}
      <span className={variant === "bottomNav" ? "text-xs" : "text-sm"}>
        {label}
      </span>
    </NavLink>
  );
}
