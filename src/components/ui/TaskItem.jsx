import { useState } from "react";
// import { navigate } from "react-router-dom";
import { format } from "date-fns";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import cn from "../../utils/cn";

import RoundBtn from "./RoundBtn";
import PriorityCorner from "./PriorityCorner";

export default function TaskItem({
  task,
  onToggleComplete,
  onSelectTask,
  onEdit,
  onDelete,
}) {
  const {
    // === 基礎屬性 ===
    id,
    content,
    isCompleted = false,

    // === 組織與層級 ===
    projectId = "default",
    pName,
    pIcon,
    pColor,
    pBgColor,
    subTasks = [],
    tags = [],

    //   // === 時間與排程 ===
    dueDate = null,
    remind = null,
    //   createdAt,

    //   // === 優先級與排序 ===
    priority = "none",
    //   isPinned = false,
    promodoro: { estimated = 0, completed = 0 } = {},

    //   // === 備註與附件 ===
    note = {},

    //   // === 重複性任務 ===
    //   recurrence = null,
  } = task;

  const metadataPillClass =
    "flex items-center gap-1 px-2 py-0.5 rounded-full transition-colors";

  return (
    <div
      onClick={() => onSelectTask(id)}
      className={cn(
        "relative w-full bg-white rounded-lg rounded-tl-none shadow-sm overflow-hidden",
        "transition-shadow duration-200 hover:shadow-md"
      )}
    >
      {/* --- 左側主要顯示區 --- */}
      <div className="flex items-center gap-4 p-2 pl-5">
        {/* 勾選框 */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleComplete(id);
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

        {<PriorityCorner priority={priority} completed={isCompleted} />}

        <div className="flex flex-col gap-1">
          {/* --- 上半部內容--- */}
          <div className="flex items-baseline gap-2">
            {/* Content */}
            <p
              className={cn(
                "text-md text-gray-800 break-words",
                isCompleted && "line-through text-gray-400"
              )}
            >
              {content}
            </p>

            {/* Tags */}
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs text-gray-400 font-medium whitespace-nowrap"
              >
                #{tag}
              </span>
            ))}
          </div>
          {/* --- 右下半內容--- */}
          <div className="flex items-baseline gap-1.5 text-xs mt-0.5 flex-wrap">
            {/* 主題 (Project Pill) */}
            <button
              className={cn(
                metadataPillClass,
                pBgColor ? pBgColor : "bg-gray-100",
                pColor ? pColor : "text-gray-600",
                "hover:opacity-70"
              )}
              onClick={(e) => {
                e.stopPropagation();
                // navigate(...); // 未來會加上導航邏輯
              }}
              title={`主題: ${pName || "任務"}`}
            >
              <FontAwesomeIcon icon={pIcon || "inbox"} />
              <span className="font-medium">{pName || "任務"}</span>
            </button>

            {/* 番茄鐘標籤 (Pomodoro Pill) */}
            {estimated > 0 && (
              <div
                className={cn(metadataPillClass, "flex items-center bg-red-50")}
                title={`番茄鐘進度: ${completed} / ${estimated}`}
              >
                {estimated > 4 ? (
                  <div className="flex items-center gap-1">
                    <FontAwesomeIcon icon="clock" className="text-red-500" />
                    <span className="font-medium tracking-wider">
                      {completed}/{estimated}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-0.5 py-0.5">
                    {[...Array(estimated)].map((_, index) => (
                      <FontAwesomeIcon
                        icon="clock"
                        key={index}
                        className={cn(
                          index < completed ? "text-red-500" : "text-red-200"
                        )}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 提醒標籤 (Reminder Pill) */}
            {remind && (
              <div
                className={cn(
                  metadataPillClass,
                  "bg-purple-100 text-purple-700"
                )}
                title={`提醒於 ${format(new Date(remind), "p")}`}
              >
                <FontAwesomeIcon icon="bell" />
                <span className="font-medium">
                  {format(new Date(remind), "HH:mm")}
                </span>
              </div>
            )}
            {/* 備註圖示 (Note Icon) */}
            {note && (
              <div className="text-gray-400 hover:text-gray-500" title="有備註">
                <FontAwesomeIcon icon="sticky-note" />
              </div>
            )}

            {/* 子任務圖示 (Subtask Icon) */}
            {subTasks && subTasks.length > 0 && (
              <div
                className="text-gray-400 hover:text-gray-500"
                title={`有 ${subTasks.length} 個子任務`}
              >
                <FontAwesomeIcon icon="list-check" />
              </div>
            )}
          </div>
        </div>

        {/* --- 右側次要顯示區 (先留空) --- */}
        <div
          className="ml-auto flex items-center gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          {/* 截止日期 */}
          {dueDate && !isCompleted && (
            <div className="text-gray-500 whitespace-nowrap">
              {format(new Date(dueDate), "M月d日")}
            </div>
          )}

          {!isCompleted && (
            <RoundBtn
              icon="play"
              size="sm"
              aria-label="開始番茄鐘"
              // onClick={() => onStartPomodoro(id)} // 需要新的 prop
              className="bg-red-100 text-red-400 hover:bg-red-200 hover:text-red-500"
            />
          )}

          <div className="hidden md:block">
            <RoundBtn
              icon="pen-to-square"
              size="sm"
              aria-label="編輯任務"
              onClick={() => onEdit(id)}
              className="text-gray-400 hover:text-blue-600"
            />

            <RoundBtn
              icon="trash"
              size="sm"
              aria-label="刪除任務"
              onClick={() => onDelete(id)}
              className="text-gray-400 hover:text-red-600"
            />
          </div>

          <div className="block md:hidden">
            <RoundBtn
              icon="ellipsis"
              size="sm"
              aria-label="更多"
              onClick={""}
              className="text-gray-400 hover:text-blue-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
