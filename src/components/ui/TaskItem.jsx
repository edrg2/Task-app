import { useState } from "react";
import { format } from "date-fns";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import cn from "../../utils/cn";

import RoundBtn from "../ui/RoundBtn";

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

  return;
}
