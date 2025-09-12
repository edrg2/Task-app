import { formatInTimeZone } from "date-fns-tz";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import cn from "../../../utils/cn";

const metadataPillClass =
  "flex items-center gap-1 px-2 py-0.5 rounded-full transition-colors";

export default function TaskMetadata({
  pName,
  pIcon,
  pBgColor,
  pColor,
  estimated,
  completed,
  remind,
  subTasks,
  note,
}) {
  return (
    <div
      className="flex items-baseline gap-1.5 text-xs mt-0.5 flex-wrap"
      data-testid="mock-task-metadata"
    >
      {/* 主題 (Project Pill) */}
      <button
        className={cn(metadataPillClass, pBgColor, pColor, "hover:opacity-70")}
        onClick={(e) => {
          e.stopPropagation();
          // navigate(...); // 未來會加上導航邏輯
        }}
        title={`主題: ${pName}`}
      >
        <FontAwesomeIcon icon={pIcon} data-testid={`icon-${pIcon}`} />
        <span className="font-medium">{pName}</span>
      </button>

      {/* 番茄鐘標籤 (Pomodoro Pill) */}
      {estimated > 0 && (
        <div
          className={cn(metadataPillClass, "flex items-center bg-red-50")}
          title={`番茄鐘進度: ${completed} / ${estimated}`}
        >
          {estimated > 4 ? (
            <div className="flex items-center gap-1">
              <FontAwesomeIcon
                icon="clock"
                className="text-red-500"
                data-testid="icon-clock-single"
              />
              <span className="font-medium tracking-wider">
                {completed}/{estimated}
              </span>
            </div>
          ) : (
            <>
              {/* 螢幕寬 < sm 時只顯示數字 (手機模式) */}
              <div className="flex items-center gap-1 sm:hidden">
                <FontAwesomeIcon
                  icon="clock"
                  className="text-red-500"
                  data-testid="icon-clock-mobile"
                />
                <span className="font-medium tracking-wider">
                  {completed}/{estimated}
                </span>
              </div>

              {/* 螢幕寬 > sm 時顯示圖示進度條 (電腦模式) */}
              <div className="hidden items-center gap-0.5 py-0.5 sm:flex">
                {[...Array(estimated)].map((_, index) => (
                  <FontAwesomeIcon
                    icon="clock"
                    key={index}
                    className={cn(
                      index < completed ? "text-red-500" : "text-red-200"
                    )}
                    data-testid={`icon-clock-desktop-${index}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* 提醒標籤 (Reminder Pill) */}
      {remind && (
        <div
          className={cn(metadataPillClass, "bg-purple-100 text-purple-700")}
          title={`提醒於 ${formatInTimeZone(new Date(remind), "UTC", "p")}`}
        >
          <FontAwesomeIcon icon="bell" data-testid="icon-bell" />
          <span className="font-medium">
            {formatInTimeZone(new Date(remind), "UTC", "HH:mm")}
          </span>
        </div>
      )}

      {/* 子任務圖示 (Subtask Icon) */}
      {subTasks && subTasks.length > 0 && (
        <div
          className="text-textcolor-lighter hover:text-textcolor-light"
          title={`有 ${subTasks.length} 個子任務`}
        >
          <FontAwesomeIcon icon="list-check" data-testid="icon-list-check" />
        </div>
      )}

      {/* 備註圖示 (Note Icon) */}
      {note && (
        <div
          className="text-textcolor-lighter hover:text-textcolor-light"
          title="有備註"
        >
          <FontAwesomeIcon icon="file-lines" data-testid="icon-file-lines" />
        </div>
      )}
    </div>
  );
}
