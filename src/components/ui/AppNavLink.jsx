// 全域 NavLink 按鈕 ( iconSize 與 className 含預設樣式 )
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import cn from "../../utils/cn";
import "../../utils/fontawesome";

const variants = {
  // SideBar 樣式
  sideBar: {
    base: "flex items-center gap-2 px-4 py-3 rounded-md text-sm font-medium",
    active: "bg-primary text-background",
    inactive: "text-textcolor hover:bg-background-200",
    text: "text-sm",
  },
  // BottomNav 樣式
  bottomNav: {
    base: "flex flex-col items-center justify-center gap-1 rounded-xl border-radius-xl",
    active: "text-primary hover:bg-background-100 bg-background shadow-md",
    inactive: "text-textcolor-light hover:bg-background-200",
    text: "text-xs",
  },
  // MobileHeader Tabs 樣式
  mobileTab: {
    base: "flex-1 rounded-lg py-2 px-2 text-center text-sm font-medium",
    active: "bg-primary text-background shadow-md",
    inactive: "text-textcolor hover:bg-background-200",
    text: "text-sm",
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
      "transition-colors duration-200",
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
      <span className={selectedVariant.text}>{label}</span>
    </NavLink>
  );
}
