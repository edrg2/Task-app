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
      aria-label={isCompleted ? "標記為已完成" : "標記為未完成"}
      data-testid="mock-task-checkbox"
    >
      <div
        className={cn(
          "h-6 w-6 rounded-full border-1 flex items-center justify-center cursor-pointer transition-all duration-200",
          isCompleted
            ? "border-primary bg-primary"
            : "border-textcolor-light hover:border-primary"
        )}
      >
        {isCompleted && (
          <FontAwesomeIcon
            icon="check"
            className="text-background text-sm"
            data-testid="icon-check"
          />
        )}
      </div>
    </button>
  );
}
