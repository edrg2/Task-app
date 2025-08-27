import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import cn from "../../../utils/cn";

export default function TaskCheckbox({ onToggle, isCompleted }) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      role="checkbox"
      aria-checked={isCompleted}
      aria-label={isCompleted ? "標記為未完成" : "標記為已完成"}
    >
      <div
        className={cn(
          "h-6 w-6 rounded-full border-1 flex items-center justify-center cursor-pointer transition-all duration-200",
          isCompleted
            ? "border-blue-400 bg-blue-400"
            : "border-gray-400 hover:border-blue-500"
        )}
      >
        {isCompleted && (
          <FontAwesomeIcon icon="check" className="text-white text-sm" />
        )}
      </div>
    </button>
  );
}
