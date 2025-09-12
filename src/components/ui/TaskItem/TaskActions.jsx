import { formatInTimeZone } from "date-fns-tz";
import RoundBtn from "../RoundBtn";

export default function TaskActions({ dueDate, isCompleted }) {
  return (
    <div className="flex gap-2 items-center" data-testid="mock-task-actions">
      {!isCompleted && (
        <RoundBtn
          icon="play"
          size="sm"
          aria-label="開始番茄鐘"
          // onClick={() => onStartPomodoro(id)} // 需要新的 prop
          className="mr-1 bg-red-100 text-red-500 hover:bg-red-200 hover:text-red-500"
        />
      )}

      {/* 截止日期 */}
      {dueDate && (
        <div className="mr-2 text-xs text-textcolor-light whitespace-nowrap">
          {formatInTimeZone(new Date(dueDate), "UTC", "M月d日")}
        </div>
      )}
    </div>
  );
}
