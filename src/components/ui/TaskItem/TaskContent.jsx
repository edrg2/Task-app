import cn from "../../../utils/cn";

export default function TaskContent({ content, tags, isCompleted }) {
  return (
    <div className="flex items-baseline gap-2">
      {/* 主要內容 */}
      <p
        className={cn(
          "text-md text-gray-800 break-words",
          isCompleted && "line-through text-gray-400"
        )}
      >
        {content}
      </p>

      {/* 標籤 */}
      {tags.map((tag) => (
        <span
          key={tag}
          className="text-xs text-gray-400 font-medium whitespace-nowrap"
        >
          #{tag}
        </span>
      ))}
    </div>
  );
}
