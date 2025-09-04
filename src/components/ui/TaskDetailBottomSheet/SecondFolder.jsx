import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import cn from "../../../utils/cn";
import "../../../utils/fontawesome";

import RoundBtn from "../RoundBtn";

export default function SecondFolder({
  selectedTask,
  onAddSubTask,
  onToggleSubTask,
  onDeleteSubTask,
  isAnimated,
}) {
  const { register, watch } = useFormContext();
  const currentNote = watch("note");

  const [newSubTaskContent, setNewSubTaskContent] = useState("");

  const handleAddNewSubTask = () => {
    if (newSubTaskContent.trim()) {
      onAddSubTask(newSubTaskContent.trim());
      setNewSubTaskContent(""); // 清空輸入框
    }
  };

  return (
    <div
      className={cn("h-full p-8", isAnimated && "overflow-y-auto")}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="mb-4">
        <div className="flex items-center gap-2 py-2 border-b border-background-200">
          <FontAwesomeIcon
            icon="list-check"
            size="md"
            className="text-textcolor"
          />
          <h4 className="text-lg font-medium text-textcolor">子任務</h4>
          <span className="text-xs text-textcolor-lighter ml-auto mr-4">
            無須儲存
          </span>
        </div>
        {selectedTask.subTasks && selectedTask.subTasks.length > 0 ? (
          <ul className="flex flex-col gap-2 mt-2">
            {selectedTask.subTasks.map((subTask) => (
              <li
                key={subTask.id}
                className="flex items-center gap-2 pl-4 pr-2 group"
              >
                <input
                  type="checkbox"
                  checked={subTask.isCompleted}
                  onChange={() => onToggleSubTask(subTask.id)}
                  className="form-checkbox h-4 w-4 text-blue-600 rounded"
                />
                <span
                  className={cn(
                    "flex-grow",
                    subTask.isCompleted && "line-through text-textcolor-lighter"
                  )}
                >
                  {subTask.content}
                </span>
                <RoundBtn
                  icon="trash"
                  onClick={() => onDeleteSubTask(subTask.id)}
                  size="md"
                  className="hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="刪除子任務"
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 pl-4 py-2 text-textcolor-lighter">尚無子任務</p>
        )}
        {/* 新增子任務的 UI */}
        <div className="flex items-center gap-2 mt-2">
          <input
            type="text"
            className="flex-grow pl-4 py-2 border rounded-md border-background-200 bg-background-white focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="新增子任務..."
            value={newSubTaskContent}
            onChange={(e) => setNewSubTaskContent(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddNewSubTask();
              }
            }}
          />
          <button
            type="button"
            onClick={handleAddNewSubTask}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark disabled:bg-textcolor-lighter disabled:cursor-not-allowed"
            disabled={!newSubTaskContent.trim()}
          >
            <FontAwesomeIcon icon="plus" size="lg" />
          </button>
        </div>
      </div>

      {/* 備註區塊 */}
      <div className="pt-2 border-t border-background-200">
        <div className="flex items-center gap-2 py-2 text-textcolor">
          <FontAwesomeIcon icon="file-lines" size="md" />
          <h4 className="text-lg font-medium">備註</h4>
        </div>
        <textarea
          {...register("note")}
          className="w-full p-2 border rounded-md border-background-200 bg-background-white focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="添加備註..."
          rows="5"
          value={currentNote || ""}
        ></textarea>
      </div>
    </div>
  );
}
