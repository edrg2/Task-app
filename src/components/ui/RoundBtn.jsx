// 圓形按鈕 ( size 與 className 含預設樣式，通知紅點: 預設 off )
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import cn from "../../utils/cn";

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

export default function RoundBtn({
  icon,
  onClick,
  size,
  "aria-label": ariaLabel = "圓形按鈕",
  className,
  showBadge = false,
  ...rest
}) {
  const currentSize = sizeClasses[size] || sizeClasses.md;

  const finalAriaLabel = showBadge ? `${ariaLabel} (有新通知)` : ariaLabel;

  const btnClass = cn(
    "relative inline-flex items-center justify-center rounded-full text-textcolor-light cursor-pointer",
    "transition-colors duration-200 hover:text-textcolor hover:bg-background-200",
    currentSize.button,
    className
  );

  return (
    <button
      type="button"
      onClick={onClick}
      className={btnClass}
      aria-label={finalAriaLabel}
      {...rest}
    >
      <FontAwesomeIcon
        icon={icon}
        size={currentSize.icon}
        data-testid={`icon-${icon}`}
        fixedWidth
      />
      {/* 通知紅點 */}
      {showBadge && (
        <span
          className={cn("absolute bg-red-500 rounded-full", currentSize.badge)}
          aria-hidden="true"
          data-testid="notification-badge"
        ></span>
      )}
    </button>
  );
}
