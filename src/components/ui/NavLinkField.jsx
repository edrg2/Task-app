import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import cn from "../../utils/cn";
import "./../../libs/fontawesome";

export default function NavLinkField({
  path,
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
    <NavLink key={path} to={`/${path}`} className={NavLinkClass}>
      <FontAwesomeIcon icon={icon} size={iconSize} fixedWidth />
      <span className="text-sm">{label}</span>
    </NavLink>
  );
}
