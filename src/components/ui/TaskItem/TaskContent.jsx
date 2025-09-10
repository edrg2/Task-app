import cn from "../../../utils/cn";

export default function TaskContent({ content, tags, isCompleted }) {
  return (
    <div className="flex items-baseline gap-2" data-testid="mock-task-content">
      {/* 主要內容 */}
      <p
        className={cn(
          "text-md text-textcolor break-words",
          isCompleted && "line-through text-textcolor-lighter"
        )}
      >
        {content}
      </p>

      {/* 標籤 */}
      {tags.map((tag) => (
        <span
          key={tag}
          className="text-xs text-textcolor-lighter font-medium whitespace-nowrap"
        >
          #{tag}
        </span>
      ))}
    </div>
  );
}
