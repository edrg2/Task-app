// 圓形按鈕 ( size 與 className 含預設樣式，通知紅點: 預設 off )
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import cn from "../../utils/cn";

export default function RoundBtn({
  icon,
  onClick,
  size = "md",
  className,
  showbadge = false,
}) {
  const sizeClasses = {
    sm: {
      button: "p-1.5",
      icon: "sm",
      badge: "w-1.5 h-1.5 top-0 right-0",
    },
    md: {
      button: "p-2",
      icon: "lg",
      badge: "w-2 h-2 top-0 right-0",
    },
    lg: {
      button: "p-2.5",
      icon: "xl",
      badge: "w-2.5 h-2.5 top-0.5 right-0.5",
    },
  };

  const currentSize = sizeClasses[size] || sizeClasses.md;

  const btnClass = cn(
    "relative inline-flex items-center justify-center rounded-full text-gray-500 cursor-pointer",
    "transition-colors duration-200 hover:text-gray-800 hover:bg-gray-200",
    currentSize.button,
    className
  );

  return (
    <button type="button" onClick={onClick} className={btnClass}>
      <span className="sr-only">按鈕{icon}</span>
      <FontAwesomeIcon icon={icon} size={currentSize.icon} fixedWidth />
      {/* 通知紅點 */}
      {showbadge && (
        <span
          className={cn("absolute bg-red-500 rounded-full", currentSize.badge)}
        ></span>
      )}
    </button>
  );
}
