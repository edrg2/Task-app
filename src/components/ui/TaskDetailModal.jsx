import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useForm, FormProvider } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import {
  clearSelectedTask,
  deleteTask,
  updateTask,
} from "../../store/slices/tasksSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import cn from "../../utils/cn";
import "../../utils/fontawesome";

import RoundBtn from "./RoundBtn";

export default function TaskDetailModal() {
  // 資料夾
  const [openFolderIndex, setOpenFolderIndex] = useState(2);

  // 屬性欄彈窗
  const [isSelectPopupOpen, setIsSelectPopupOpen] = useState(false);
  const [currentSelectingField, setCurrentSelectingField] = useState(null);

  const dispatch = useDispatch();
  const isDetailModalOpen = useSelector(
    (state) => state.tasks.isDetailModalOpen
  );

  const selectedTaskId = useSelector((state) => state.tasks.selectTaskId);
  const tasks = useSelector((state) => state.tasks.items);

  // 開啟所選任務的 Modal
  const selectedTask = tasks.find((task) => task.id === selectedTaskId);

  // 關閉 Modal
  const handleCloseModal = () => {
    dispatch(clearSelectedTask());
    setOpenFolderIndex(2);
  };

  // 初始化 react-hook-form
  const methods = useForm({
    // resolver: yupResolver(taskSchema), // 加入驗證解析器
    defaultValues: selectedTask,
  });

  const {
    handleSubmit,
    reset,
    formState: { isDirty, isValid },
  } = methods;

  // 重製 react-hook-form
  useEffect(() => {
    if (selectedTask) {
      reset(selectedTask);
    }
  }, [selectedTask, reset]);

  // 提交表單推送至 Redux
  const onSubmit = (data) => {
    console.log("表單提交數據:", data);
    dispatch(updateTask({ id: selectedTask.id, updates: data }));
    handleCloseModal();
  };

  if (!isDetailModalOpen || !selectedTask) {
    return null;
  }

  // 開啟所選的屬性彈窗
  const openSelectPopup = (field) => {
    setCurrentSelectingField(field);
    setIsSelectPopupOpen(true);
  };

  // 關閉所選的屬性彈窗
  const closeSelectPopup = () => {
    setCurrentSelectingField(null);
    setIsSelectPopupOpen(false);
  };

  const handleSaveClick = () => {
    handleSubmit(onSubmit)();
  };

  // 開關狀態
  const handleFolderClick = (index) => {
    setOpenFolderIndex(openFolderIndex === index ? 1 : index);
  };

  const folderContents = [
    {
      id: 1,
      title: "任務資訊",
      content: (
        <div className="py-4">
          <div className="flex items-center justify-between py-2 border-b border-background-200">
            <span className="text-textcolor-light">專案</span>
            <button
              type="button"
              onClick={() => openSelectModal("project")} // 點擊打開專案選擇 Modal
              className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 hover:bg-blue-200"
            >
              {selectedTask.project || "選擇專案"}
            </button>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-background-200">
            <span className="text-textcolor-light">標籤</span>
            <button
              type="button"
              onClick={() => openSelectModal("tags")} // 點擊打開標籤選擇 Modal
              className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 hover:bg-purple-200"
            >
              {selectedTask.tags && selectedTask.tags.length > 0
                ? selectedTask.tags.join(", ")
                : "添加標籤"}
            </button>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-background-200">
            <span className="text-textcolor-light">優先級</span>
            <button
              type="button"
              onClick={() => openSelectModal("priority")} // 點擊打開優先級選擇 Modal
              className={`px-3 py-1 rounded-full ${
                selectedTask.priority === "高"
                  ? "bg-red-100 text-red-700"
                  : selectedTask.priority === "中"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-gray-100 text-gray-700"
              } hover:opacity-80`}
            >
              {selectedTask.priority || "未設定"}
            </button>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-background-200">
            <span className="text-textcolor-light">番茄鐘</span>
            <button
              type="button"
              onClick={() => openSelectModal("promodoro")} // 點擊打開番茄鐘選擇 Modal
              className="px-3 py-1 rounded-full bg-orange-100 text-orange-700 hover:bg-orange-200"
            >
              {selectedTask.promodoro
                ? `${selectedTask.promodoro} 次`
                : "設定次數"}
            </button>
          </div>
          {/* 其他你可能有的屬性，例如：截止日期、提醒、重複等 */}
          <div className="flex items-center justify-between py-2 border-b border-background-200">
            <span className="text-textcolor-light">截止日期</span>
            <button
              type="button"
              onClick={() => openSelectModal("dueDate")}
              className="px-3 py-1 rounded-full bg-green-100 text-green-700 hover:bg-green-200"
            >
              {selectedTask.dueDate
                ? format(new Date(selectedTask.dueDate), "yyyy-MM-dd")
                : "設定日期"}
            </button>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-textcolor-light">提醒</span>
            <button
              type="button"
              onClick={() => openSelectModal("remind")}
              className="px-3 py-1 rounded-full bg-teal-100 text-teal-700 hover:bg-teal-200"
            >
              {selectedTask.remind ? "已設定" : "設定提醒"}
            </button>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      title: "子任務與備註",
      content: (
        <div className="py-4">
          <div className="mb-4">
            <h4 className="text-lg font-medium mb-2">子任務</h4>
            {/* 這裡可以放置子任務列表和新增子任務的 UI */}
            <p className="text-textcolor-light">尚無子任務</p>
          </div>
          <div>
            <h4 className="text-lg font-medium mb-2">備註</h4>
            <textarea
              {...methods.register("note")}
              className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="添加備註..."
              rows="5"
            ></textarea>
          </div>
        </div>
      ),
    },
  ];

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
      {isDetailModalOpen && (
        <motion.div
          key="task-detail-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.2 } }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          onClick={handleCloseModal}
          className="fixed inset-0 bg-background-black/70 z-40 md:hidden"
        />
      )}

      {/* 任務詳情 Modal */}
      {isDetailModalOpen && selectedTask && (
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{
            y: "10%",
            opacity: 1,
            transition: { type: "spring", stiffness: 450, damping: 25 },
          }}
          exit={{ y: "100%", opacity: 0, transition: { duration: 0.2 } }}
          className={
            "fixed bottom-0 left-0 w-full h-[80vh] bg-background-white rounded-t-2xl shadow-lg z-50 flex flex-col md:hidden"
          }
        >
          {/* Modal Header */}
          <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="relative flex items-center justify-between p-2">
                <div className="flex gap-2">
                  <RoundBtn icon="xmark" onClick={handleCloseModal} size="md" />
                  <RoundBtn
                    icon="floppy-disk"
                    onClick={handleSaveClick}
                    size="md"
                    disabled={!isDirty || !isValid}
                    className={cn(
                      !isDirty || !isValid
                        ? "bg-background-100 cursor-not-allowed"
                        : "text-green-500 bg-green-100 hover:text-green-600 hover:bg-green-200"
                    )}
                  />
                </div>
                <input
                  id="content"
                  type="text"
                  {...methods.register("content")}
                  className={cn(
                    "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-sm pt-1 text-lg text-center focus:outline-none",
                    isCompleted && "line-through text-textcolor-lighter"
                  )}
                />
                <div className="flex gap-2">
                  <RoundBtn
                    icon="thumbtack"
                    size="md"
                    className="hover:text-blue-500"
                  />
                  <RoundBtn
                    icon="trash"
                    size="md"
                    className="hover:text-red-500"
                  />
                </div>
              </div>

              {/* Modal Content */}
              <div className="h-full flex flex-col items-center pb-[10%] overflow-y-auto">
                {folderContents.map((folder) => (
                  <div
                    key={folder.id}
                    onClick={() => handleFolderClick(folder.id)}
                    className="w-full bg-background-white border-t-1 border-background-200"
                  >
                    <div className="flex justify-center items-center gap-4 w-full p-4 text-lg text-textcolor">
                      <span>{folder.title}</span>
                      <motion.div
                        animate={{
                          rotate: openFolderIndex === folder.id ? 180 : 0,
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        <FontAwesomeIcon icon="chevron-down" />
                      </motion.div>
                    </div>

                    <AnimatePresence>
                      {openFolderIndex === folder.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "453px", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden bg-background-100 px-8"
                        >
                          {folder.content}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              {/* Modal Footer */}
              <div className="fixed bottom-20 w-full h-12 flex flex-col justify-center text-right text-textcolor-light bg-background-white pr-12 border-t-1 border-background-200">
                <p>創建於{createdAt}</p>
              </div>
            </form>
          </FormProvider>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
