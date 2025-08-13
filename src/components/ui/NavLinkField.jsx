// SideBar按鈕 ( iconSize 與 className 含預設樣式 )
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import cn from "../../utils/cn";
import "../../utils/fontawesome";

export default function NavLinkField({
  path,
  end = true,
  icon,
  iconSize = "xl",
  label,
  className,
}) {
  const NavLinkClass = ({ isActive }) =>
    cn(
      "flex items-center gap-2 px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200",
      isActive ? "bg-blue-500 text-white" : "text-gray-700 hover:bg-gray-200",
      className
    );

  return (
    <NavLink to={path} end={end} className={NavLinkClass}>
      <FontAwesomeIcon
        icon={icon}
        size={iconSize}
        data-testid={`icon-${icon}`}
        fixedWidth
      />
      <span className="text-sm">{label}</span>
    </NavLink>
  );
}
