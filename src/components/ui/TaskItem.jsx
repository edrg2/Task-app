import { useState } from "react";
import { format } from "date-fns";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import cn from "../../utils/cn";

import RoundBtn from "../ui/RoundBtn";

// --- 假數據 (用於在 TaskList 中直接預覽) ---
export const mockTask = {
  id: "1",
  content: "設計一個看起來很酷的 Task Item 元件",
  isCompleted: false,
  projectId: "proj_123",
  tags: ["UI", "UX"],
  dueDate: new Date(),
  priority: "high",
  pomodoro: { estimated: 4, completed: 1 },
};

// 假專案數據，方便預覽
const projectDetails = {
  proj_123: {
    name: "作品集",
    color: "bg-indigo-500",
    textColor: "text-indigo-100",
  },
};

const priorityClasses = {
  high: "bg-red-500",
  medium: "bg-yellow-500",
  low: "bg-green-500",
  none: "bg-gray-300",
};

export default function TaskItem({
  task,
  onToggleComplete,
  onSelectTask,
  onEdit,
  onDelete,
}) {
  const [isHovered, setIsHovered] = useState(false);
  // const {
  //   // === 基礎屬性 ===
  //   id,
  //   content,
  //   isCompleted = false,

  //   // === 組織與層級 ===
  //   projectId = "",
  //   subTasks = [],
  //   tags = [],

  //   // === 時間與排程 ===
  //   dueDate = null,
  //   createdAt,

  //   // === 優先級與排序 ===
  //   priority = "none",
  //   isPinned = false,
  //   promodoro: { estimated = 0, completed = 0 } = {},

  //   // === 備註與附件 ===
  //   note = {},

  //   // === 進階(重複性任務與協作) ===
  //   recurrence = null,
  //   assigneeId = null,
  // } = task;

  const { content, isCompleted, projectId, tags, dueDate, priority, pomodoro } =
    task;

  const project = projectDetails[projectId] || {
    name: "未分類",
    color: "bg-gray-500",
  };

  return (
    // --- 佈局根元素 ---
    <div className="flex items-start gap-3 p-3 border-b border-gray-200">
      {/* === 左側區域 (主要顯示) === */}
      <div className="flex-shrink-0 pt-1">
        {/* 勾選框 (靜態) */}
        <div
          className={cn(
            "h-5 w-5 rounded-full border-2 flex items-center justify-center",
            isCompleted ? "border-gray-400 bg-gray-400" : "border-gray-400"
          )}
        >
          {isCompleted && (
            <FontAwesomeIcon icon="check" className="text-white text-xs" />
          )}
        </div>
      </div>

      {/* --- 主要內容區 --- */}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline flex-wrap gap-x-2">
          {/* Content (任務內容) */}
          <p
            className={cn(
              "text-gray-800",
              isCompleted && "line-through text-gray-500"
            )}
          >
            {content}
          </p>
          {/* Tags (標籤) */}
          {tags?.map((tag) => (
            <span key={tag} className="text-sm text-blue-600">
              #{tag}
            </span>
          ))}
        </div>

        <div className="mt-1 flex items-center gap-4 text-sm text-gray-500">
          {/* Project ID (專案標籤) */}
          <div className="relative pr-3">
            <span
              className={cn(
                "px-2 py-0.5 text-xs font-medium rounded-sm",
                project.color,
                project.textColor
              )}
            >
              {project.name}
            </span>
          </div>
          {/* Promodoro (番茄鐘) */}
          {pomodoro?.estimated > 0 && !isCompleted && (
            <div className="flex items-center gap-1.5">
              <FontAwesomeIcon icon="clock" />
              <span>
                {pomodoro.completed}/{pomodoro.estimated}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* === 右側區域 (次要顯示) === */}
      <div className="flex items-center gap-2 pt-0.5">
        {/* 編輯和刪除按鈕 (暫時隱藏或靜態顯示) */}
        {/* 
        <div className="flex items-center gap-1">
          <RoundBtn icon="pencil" size="sm" aria-label="編輯任務" />
          <RoundBtn icon="trash" size="sm" aria-label="刪除任務" />
        </div> 
        */}

        {/* 優先級 */}
        <div className="w-8 text-center" title={`優先級: ${priority}`}>
          <FontAwesomeIcon
            icon="flag"
            className={cn(priorityClasses[priority])}
          />
        </div>

        {/* 截止日期 */}
        {dueDate && (
          <div className="w-20 text-right text-sm text-gray-600">
            {format(new Date(dueDate), "M月d日")}
          </div>
        )}
      </div>
    </div>
  );
}
