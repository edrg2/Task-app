import cn from "../../../utils/cn";

const priorityClasses = {
  high: "border-t-red-500 border-l-red-500",
  medium: "border-t-yellow-500 border-l-yellow-500",
  low: "border-t-green-500 border-l-green-500",
};

export default function PriorityCorner({ priority, isCompleted }) {
  if (!priority || priority === "none") {
    return null;
  }

  return (
    <div
      className={cn(
        "absolute top-0 left-0 h-0 w-0",
        "border-8 border-r-transparent border-b-transparent",
        priorityClasses[priority],
        isCompleted && "opacity-50"
      )}
      title={`優先級: ${priority}`}
      data-testid="mock-task-priority-corner"
    />
  );
}
