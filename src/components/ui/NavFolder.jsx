import { memo } from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion, AnimatePresence } from "framer-motion";
import "./../../libs/fontawesome";

// ui components
import NavLinkField from "./NavLinkField";

export default memo(function NavFolder({
  title,
  key,
  icon,
  items,
  isOpen,
  onToggle,
  ...rest
}) {
  return (
    <div>
      <button
        onClick={() => onToggle(key)}
        className="flex items-center justify-between w-full px-4 py-2.5 rounded-md text-sm font-medium text-gray-700 cursor-pointer transition-colors hover:bg-gray-200"
      >
        <FontAwesomeIcon icon={icon} size="lg" fixedWidth />
        <span>{title}</span>
        <FontAwesomeIcon
          icon={isOpen ? "chevron-up" : "chevron-down"}
          size="sm"
          fixedWidth
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden flex flex-col gap-1"
          >
            {items.map((item) => (
              <NavLinkField
                path={item.path}
                icon={item.icon}
                iconSize="2xs"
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
