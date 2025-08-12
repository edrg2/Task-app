import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./../../libs/fontawesome";

export default function NavLinkField({
  path,
  icon,
  iconSize = "lg",
  label,
  ...rest
}) {
  return (
    <NavLink key={path} to={path} {...rest}>
      <FontAwesomeIcon icon={icon} size={iconSize} fixedWidth />
      <span className="text-sm">{label}</span>
    </NavLink>
  );
}
