import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useForm, FormProvider } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import {
  deleteTask,
  updateTask,
  toggleSubTaskCompletion,
  addSubTask,
  deleteSubTask,
  clearSelectedTask,
} from "../../../store/slices/tasksSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import cn from "../../../utils/cn";
import "../../../utils/fontawesome";

import RoundBtn from "../RoundBtn";
import FirstFolder from "./firstFolder";
import SecondFolder from "./secondFolder";

export default function TaskDetailBottomSheet() {
  // 資料夾
  const [openFolderIndex, setOpenFolderIndex] = useState(2);
  const [isFolderAnimated, setIsFolderAnimated] = useState(false);

  // 屬性欄彈窗
  const [isSelectModalOpen, setIsSelectModalOpen] = useState(false);
  const [currentSelectingField, setCurrentSelectingField] = useState(null);

  // ========== 開啟選取任務相關 ==========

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

  // ================ 結束 ===============
  // ========== React-hook-form 相關 ==========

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

  // 重置 react-hook-form
  useEffect(() => {
    if (selectedTask) {
      reset({
        ...selectedTask,
        note: selectedTask.note || "",
      });
    }
  }, [selectedTask, reset]);

  // 提交表單推送至 Redux
  const onSubmit = (data) => {
    const updates = {
      ...data,
      note: data.note ? data.note.trim() : "",
    };
    console.log("表單提交數據:", data);
    dispatch(updateTask({ id: selectedTask.id, updates: updates }));
    handleCloseModal();
  };

  // 儲存並上傳更新值
  const handleSaveClick = () => {
    handleSubmit(onSubmit)();
  };

  // ================= 結束 ===================
  // ========== 子任務相關 ==========

  // 子任務完成開關
  const handleToggleSubTask = (subTaskId) => {
    dispatch(
      toggleSubTaskCompletion({ taskId: selectedTask.id, subTaskId: subTaskId })
    );
  };

  // 新增子任務
  const handleAddSubTask = (subTaskContent) => {
    if (!subTaskContent.trim()) return;
    dispatch(
      addSubTask({ taskId: selectedTask.id, subTaskContent: subTaskContent })
    );
  };

  // 刪除子任務
  const handleDeleteSubTask = (subTaskId) => {
    if (window.confirm("確定要刪除這個子任務嗎？")) {
      dispatch(
        deleteSubTask({ taskId: selectedTask.id, subTaskId: subTaskId })
      );
    }
  };

  // ============ 結束 =============
  // ========== 屬性窗相關 ==========

  // 開啟所選的屬性彈窗
  const openSelectModal = (field) => {
    setCurrentSelectingField(field);
    setIsSelectModalOpen(true);
  };

  // 關閉所選的屬性彈窗
  const closeSelectModal = () => {
    setCurrentSelectingField(null);
    setIsSelectModalOpen(false);
  };

  // ============= 結束 =============
  // ========== 資料夾相關 ==========

  // 開關狀態
  const handleFolderClick = (index) => {
    if (openFolderIndex === index) {
      setOpenFolderIndex(1);
      setIsFolderAnimated(false);
    } else {
      setOpenFolderIndex(index);
    }
  };

  const folderContents = [
    {
      id: 1,
      title: "任務資訊",
      content: <FirstFolder />,
    },
    {
      id: 2,
      title: "子任務與備註",
      content: (
        <SecondFolder
          selectedTask={selectedTask}
          onAddSubTask={handleAddSubTask}
          onToggleSubTask={handleToggleSubTask}
          onDeleteSubTask={handleDeleteSubTask}
          isAnimated={isFolderAnimated}
        />
      ),
    },
  ];

  // ============= 結束 =============

  // 刪除任務
  const handleDeleteTask = () => {
    if (window.confirm("確定要刪除這個任務嗎？")) {
      dispatch(deleteTask(selectedTask.id));
    }
  };

  if (!isDetailModalOpen || !selectedTask) {
    return null;
  }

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
                    methods.watch("isCompleted") &&
                      "line-through text-textcolor-lighter"
                  )}
                />
                {/* 置頂按鈕 */}
                <div className="flex gap-2">
                  <RoundBtn
                    icon="thumbtack"
                    size="md"
                    className="hover:text-blue-500"
                  />
                  {/* 刪除任務按鈕 */}
                  <RoundBtn
                    icon="trash"
                    onClick={handleDeleteTask}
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
                          onAnimationStart={() => {
                            setIsFolderAnimated(false);
                          }}
                          onAnimationComplete={() => setIsFolderAnimated(true)}
                          className="overflow-hidden bg-background-100"
                        >
                          {folder.content}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              {/* Modal Footer */}
              <div className="fixed bottom-20 w-full h-12 flex flex-col justify-center text-right text-textcolor-light bg-background-white pr-8 border-t-1 border-background-200">
                <p>
                  創建於{" "}
                  {selectedTask.createdAt
                    ? format(
                        new Date(selectedTask.createdAt),
                        "yyyy-MM-dd HH:mm"
                      )
                    : "N/A"}
                </p>
              </div>
            </form>
          </FormProvider>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
