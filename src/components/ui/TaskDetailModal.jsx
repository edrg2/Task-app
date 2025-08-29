import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import {
  clearSelectedTask,
  toggleTaskCompletion,
  deleteTask,
  //   updateTask,
} from "../../store/slices/tasksSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import cn from "../../utils/cn";
import "../../utils/fontawesome";

import RoundBtn from "./RoundBtn";

export default function TaskDetailModal() {
  const dispatch = useDispatch();
  const isDetailModalOpen = useSelector(
    (state) => state.tasks.isDetailModalOpen
  );

  const selectedTaskId = useSelector((state) => state.tasks.selectTaskId);
  const tasks = useSelector((state) => state.tasks.items);

  const selectedTask = tasks.find((task) => task.id === selectedTaskId);

  if (!isDetailModalOpen || !selectedTask) {
    return null;
  }

  const handleCloseModal = () => {
    dispatch(clearSelectedTask());
  };

  const {
    content,
    isCompleted,
    project,
    subTasks,
    tags,
    dueDate,
    remind,
    recurrence,
    createdAt,
    priority,
    isPinned,
    promodoro,
    note,
  } = selectedTask;

  return (
    <AnimatePresence>
      {/* Overlay 遮罩 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.2 } }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        onClick={handleCloseModal}
        className="fixed inset-0 bg-background-black/70 z-40 md:hidden"
      />

      {/* 任務詳情 Modal */}
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        animate={{
          y: "10%",
          opacity: 1,
          transition: { type: "spring", stiffness: 450, damping: 25 },
        }}
        exit={{ y: "100%", opacity: 0, transition: { duration: 0.2 } }}
        className={
          "fixed bottom-0 left-0 w-full h-[80vh] bg-background-white rounded-t-2xl shadow-lg z-50 flex flex-col p-2 md:hidden"
        }
      >
        {/* Modal Header */}
        <div className="relative flex items-center text-center justify-between">
          <RoundBtn icon="xmark" onClick={handleCloseModal} size="md" />
          <h1
            className={cn(
              "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-lg pt-2",
              isCompleted && "line-through text-textcolor-lighter"
            )}
          >
            {content}
          </h1>
          <div className="flex gap-2">
            <RoundBtn
              icon="thumbtack"
              size="md"
              className="hover:text-blue-500"
            />
            <RoundBtn icon="trash" size="md" className="hover:text-red-500" />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
