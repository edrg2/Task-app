import cn from "../../../utils/cn";

import TaskCheckbox from "./TaskCheckbox";
import TaskContent from "./TaskContent";
import TaskMetadata from "./TaskMetadata";
import TaskPriorityCorner from "./TaskPriorityCorner";
import TaskActions from "./TaskActions";

export default function TaskItem({ task, onToggleComplete, onSelectTask }) {
  const {
    // === 基礎屬性 ===
    id,
    content,
    isCompleted = false,

    // === 組織與層級 ===
    project: {
      pName = "任務",
      pIcon = "inbox",
      pColor = "text-gray-600",
      pBgColor = "bg-gray-200",
    } = {},
    subTasks = [],
    tags = [],

    // === 時間與排程 ===
    dueDate = null,
    remind = null,
    //   recurrence = null,
    //   createdAt,

    // === 優先級與排序 ===
    priority = "none",
    // isPinned = false,
    promodoro: { estimated = 0, completed = 0 } = {},

    // === 備註與附件 ===
    note = "",
  } = task;

  return (
    <div
      onClick={() => onSelectTask(id)}
      className={cn(
        "relative w-full bg-background-white rounded-xl rounded-tl-none shadow-sm overflow-hidden",
        "transition-shadow duration-200 hover:shadow-md",
        isCompleted && "opacity-60"
      )}
      data-testid={`task-item-${id}`}
    >
      {/* --- 左側主要顯示區 --- */}
      <div className="flex items-center gap-3 p-2 pl-4">
        {/* 勾選框 */}
        <TaskCheckbox
          onToggle={() => onToggleComplete(id)}
          isCompleted={isCompleted}
        />

        {/* 優先級 */}
        {<TaskPriorityCorner priority={priority} isCompleted={isCompleted} />}

        <div className="flex flex-col gap-1">
          {/* --- 上半部內容--- */}
          <TaskContent
            content={content}
            tags={tags}
            isCompleted={isCompleted}
          />

          {/* --- 下半部內容--- */}
          <TaskMetadata
            pName={pName}
            pIcon={pIcon}
            pBgColor={pBgColor}
            pColor={pColor}
            estimated={estimated}
            completed={completed}
            remind={remind}
            subTasks={subTasks}
            note={note}
          />
        </div>

        {/* --- 右側次要顯示區 --- */}
        <div
          className="ml-auto flex items-center gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <TaskActions dueDate={dueDate} isCompleted={isCompleted} />
        </div>
      </div>
    </div>
  );
}
