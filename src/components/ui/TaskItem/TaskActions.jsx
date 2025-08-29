import { format } from "date-fns";
import RoundBtn from "../RoundBtn";

export default function TaskActions({
  dueDate,
  isCompleted,
  onEdit,
  onDelete,
}) {
  return (
    <>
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
          {format(new Date(dueDate), "M月d日")}
        </div>
      )}

      {/* 顯示更多選項按鈕 (手機模式) */}
      {/* <div className="block md:hidden">
        <RoundBtn
          icon="ellipsis"
          size="sm"
          aria-label="更多"
          // onClick={}
          className="text-gray-400 hover:text-blue-600"
        />
      </div> */}

      {/* 編輯/刪除按鈕 (電腦模式) */}
      {/* <div className="hidden md:block">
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
      </div> */}
    </>
  );
}
