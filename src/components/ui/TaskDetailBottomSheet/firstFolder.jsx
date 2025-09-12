import { useFormContext } from "react-hook-form";
import { formatInTimeZone } from "date-fns-tz";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import cn from "../../../utils/cn";
import "../../../utils/fontawesome";

export default function FirstFolder({ openSelectModal }) {
  const { watch } = useFormContext();

  // 監聽表單中的值，以便在 UI 上即時更新
  const currentProject = watch("project");
  const currentTags = watch("tags");
  const currentPriority = watch("priority");
  const currentPromodoro = watch("promodoro");
  const currentDueDate = watch("dueDate");
  const currentRemind = watch("remind");

  const displayTags =
    currentTags && currentTags.length > 0
      ? currentTags.map((tag) => `#${tag}`).join(" ")
      : "添加標籤";

  return (
    <div className="h-full p-8" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center justify-between py-3 border-b border-background-200">
        <span className="text-textcolor-light">主題</span>
        <button
          type="button"
          onClick={() => openSelectModal("project")}
          className={cn(
            "px-3 py-1 rounded-full",
            currentProject?.pBgColor || "bg-gray-200",
            currentProject?.pColor || "text-gray-600",
            "hover:opacity-70"
          )}
        >
          <FontAwesomeIcon
            icon={currentProject?.pIcon || "inbox"}
            size="sm"
            className="pr-1"
          />
          {currentProject?.pName || "任務"}
        </button>
      </div>

      <div className="flex items-center justify-between py-3 border-b border-background-200">
        <span className="text-textcolor-light">標籤</span>
        <button
          type="button"
          onClick={() => openSelectModal("tags")}
          className="px-3 py-1 rounded-full bg-gray-200 text-gray-600 hover:opacity-70 max-w-[150px] truncate"
        >
          {displayTags}
        </button>
      </div>

      <div className="flex items-center justify-between py-3 border-b border-background-200">
        <span className="text-textcolor-light">優先級</span>
        <button
          type="button"
          onClick={() => openSelectModal("priority")}
          className={cn(
            "px-3 py-1 rounded-full flex items-center gap-1 hover:opacity-70",
            currentPriority === "high" && "bg-red-100 text-red-600",
            currentPriority === "medium" && "bg-yellow-100 text-yellow-600",
            currentPriority === "low" && "bg-green-100 text-green-600",
            currentPriority === "none" && "bg-gray-200 text-gray-500"
          )}
        >
          <div className="flex items-center gap-1">
            {/* 圖標 */}
            {currentPriority === "high" && (
              <FontAwesomeIcon icon="flag" size="sm" />
            )}
            {currentPriority === "medium" && (
              <FontAwesomeIcon icon="flag" size="sm" />
            )}
            {currentPriority === "low" && (
              <FontAwesomeIcon icon="flag" size="sm" />
            )}
            {currentPriority === "none" && (
              <FontAwesomeIcon icon="flag" size="sm" />
            )}

            {/* 文字 */}
            {currentPriority === "high"
              ? "高優先級"
              : currentPriority === "medium"
              ? "中優先級"
              : currentPriority === "low"
              ? "低優先級"
              : "無"}
          </div>
        </button>
      </div>

      <div className="flex items-center justify-between py-3 border-b border-background-200">
        <span className="text-textcolor-light">番茄鐘</span>
        <button
          type="button"
          onClick={() => openSelectModal("promodoro")}
          className="px-3 py-1 rounded-full bg-red-100 text-textcolor hover:opacity-70"
        >
          <div className="flex items-center gap-1">
            <FontAwesomeIcon icon="clock" size="sm" className="text-red-500" />
            {currentPromodoro && currentPromodoro?.estimated > 0 ? (
              <span>
                {currentPromodoro.estimated} 次, {currentPromodoro.duration}{" "}
                分鐘
              </span>
            ) : (
              "設定次數"
            )}
          </div>
        </button>
      </div>

      <div className="flex items-center justify-between py-3 border-b border-background-200">
        <span className="text-textcolor-light">截止日期</span>
        <button
          type="button"
          onClick={() => openSelectModal("dueDate")}
          className="px-3 py-1 rounded-full bg-teal-100 text-teal-700 hover:opacity-70"
        >
          <div className="flex items-center gap-1">
            <FontAwesomeIcon icon="calendar" size="sm" />
            {currentDueDate
              ? formatInTimeZone(new Date(currentDueDate), "UTC", "MM-dd")
              : "設定日期"}
          </div>
        </button>
      </div>

      <div className="flex items-center justify-between py-3">
        <span className="text-textcolor-light">提醒</span>
        <button
          type="button"
          onClick={() => openSelectModal("remind")}
          className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 hover:opacity-70"
        >
          <div className="flex items-center gap-1">
            <FontAwesomeIcon icon="bell" size="sm" />
            {currentRemind
              ? formatInTimeZone(currentRemind, "UTC", "MM-dd HH:mm")
              : "設定提醒"}
          </div>
        </button>
      </div>
    </div>
  );
}
