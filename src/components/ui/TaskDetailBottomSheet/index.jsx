import { useState, useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useForm, FormProvider } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  deleteTask,
  updateTask,
  clearSelectedTask,
} from "../../../store/slices/tasksSlice";
import cn from "../../../utils/cn";
import "../../../utils/fontawesome";

import RoundBtn from "../RoundBtn";
import PropsModal from "../PropsModal";
import FirstFolder from "./firstFolder";
import SecondFolder from "./secondFolder";

export default function TaskDetailBottomSheet() {
  // 資料夾
  const [openFolderIndex, setOpenFolderIndex] = useState(1);

  // 屬性欄彈窗
  const [isSelectModalOpen, setIsSelectModalOpen] = useState(false);
  const [currentSelectingField, setCurrentSelectingField] = useState(null);

  // 控制 SecondFolder 防抖
  const [isSecondFolderDirty, setIsSecondFolderDirty] = useState(false);

  // ========== 選取的 Bottom Sheet 任務相關 ==========

  const dispatch = useDispatch();
  const isDetailBottomSheetOpen = useSelector(
    (state) => state.tasks.isDetailBottomSheetOpen
  );

  const selectedTaskId = useSelector((state) => state.tasks.selectTaskId);
  const tasks = useSelector((state) => state.tasks.items);

  // 取得所選任務的資訊
  const selectedTask = tasks.find((task) => task.id === selectedTaskId);

  // 關閉 BottomSheet
  const handleCloseBottomSheet = () => {
    handleSubmit(onSubmit)();
    dispatch(clearSelectedTask());
    setOpenFolderIndex(1);
  };

  // 刪除任務
  const handleDeleteTask = () => {
    if (window.confirm("確定要刪除這個任務嗎？")) {
      dispatch(deleteTask(selectedTask.id));
    }
  };

  // ====================== 結束 =====================
  // ========== React-hook-form 相關 ==========

  // 初始化 react-hook-form
  const methods = useForm({
    // resolver: yupResolver(taskSchema), // 加入驗證解析器
  });

  const {
    handleSubmit,
    reset,
    watch,
    setValue,
    getValues,
    formState: { isValid },
  } = methods;

  const formValues = watch();

  // 重置 react-hook-form，設置預設值
  useEffect(() => {
    if (selectedTask) {
      reset({
        ...selectedTask,

        isCompleted: selectedTask.isCompleted || false,

        content: selectedTask.content || "",

        project: selectedTask.project || {
          pName: "任務",
          pIcon: "inbox",
          pColor: "text-gray-600",
          pBgColor: "bg-gray-200",
          id: "default",
        },

        tags: selectedTask.tags || [],

        priority:
          selectedTask.priority !== undefined ? selectedTask.priority : "none",

        promodoro: selectedTask.promodoro || {
          estimated: 0,
          completed: 0,
          duration: 25,
        },

        dueDate: selectedTask.dueDate || null,

        remind: selectedTask.remind || null,

        subTasks: selectedTask.subTasks || [],

        note: selectedTask.note || "",
      });
    }
  }, [selectedTask, reset]);

  // 提交表單推送至 Redux
  const onSubmit = useCallback(
    (data) => {
      // 檢查變更，若無則不推送
      if (
        !selectedTask ||
        JSON.stringify(data) === JSON.stringify(selectedTask)
      ) {
        return;
      }

      const updates = {
        ...data,
        note: data.note ? data.note.trim() : "",
      };
      console.log("表單提交數據:", updates);
      dispatch(updateTask({ id: selectedTask.id, updates: updates }));

      // 重製防抖
      setIsSecondFolderDirty(false);
    },
    [dispatch, selectedTask]
  );

  // 當 PropsModal (FirstFolder) 選擇後更新表單數據
  const handleUpdateTaskField = (field, value) => {
    setValue(field, value, { shouldDirty: true, shouldValidate: true });
    handleSubmit(onSubmit)();
  };

  // SecondFolder 防抖處理並更新表單數據
  useEffect(() => {
    if (!selectedTask) return;

    const currentSubTasks = getValues("subTasks");
    const currentNote = getValues("note");

    const subTasksChanged =
      JSON.stringify(selectedTask.subTasks) !== JSON.stringify(currentSubTasks);
    const noteChanged = selectedTask.note !== currentNote;

    setIsSecondFolderDirty(subTasksChanged || noteChanged);

    if (isSecondFolderDirty) {
      setIsSecondFolderDirty(true);
    } else {
      setIsSecondFolderDirty(false);
    }

    let handler;
    if (isSecondFolderDirty) {
      handler = setTimeout(() => {
        handleSubmit(onSubmit)();
      }, 1000);
    }

    return () => {
      if (handler) {
        clearTimeout(handler);
      }
    };
  }, [formValues, getValues, handleSubmit, onSubmit, selectedTask]);

  // ================= 結束 ===================
  // ========== 子任務相關 ==========

  // 子任務完成開關
  const handleToggleSubTask = (subTaskId) => {
    const currentSubTasks = getValues("subTasks");
    const updatedSubTasks = currentSubTasks.map((cst) =>
      cst.id === subTaskId ? { ...cst, isCompleted: !cst.isCompleted } : cst
    );
    setValue("subTasks", updatedSubTasks, { shouldDirty: true });
  };

  // 新增子任務
  const handleAddSubTask = (subTaskContent) => {
    if (!subTaskContent.trim()) return;
    const currentSubTasks = getValues("subTasks");
    const newSubTask = {
      id: String(Date.now()), // 簡單的唯一 ID
      content: subTaskContent.trim(),
      isCompleted: false,
    };
    setValue("subTasks", [...currentSubTasks, newSubTask], {
      shouldDirty: true,
    });
  };

  // 刪除子任務
  const handleDeleteSubTask = (subTaskId) => {
    if (window.confirm("確定要刪除這個子任務嗎？")) {
      const currentSubTasks = getValues("subTasks");
      const updatedSubTasks = currentSubTasks.filter(
        (st) => st.id !== subTaskId
      );
      setValue("subTasks", updatedSubTasks, { shouldDirty: true });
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
      setOpenFolderIndex(2);
    } else {
      setOpenFolderIndex(index);
    }
  };

  const folderContents = [
    {
      id: 1,
      title: "任務資訊",
      content: <FirstFolder openSelectModal={openSelectModal} />,
    },
    {
      id: 2,
      title: "子任務與備註",
      content: (
        <SecondFolder
          onAddSubTask={handleAddSubTask}
          onToggleSubTask={handleToggleSubTask}
          onDeleteSubTask={handleDeleteSubTask}
        />
      ),
    },
  ];

  // ============= 結束 =============

  if (!isDetailBottomSheetOpen || !selectedTask) {
    return null;
  }

  return (
    <AnimatePresence>
      {/* Overlay 遮罩 */}
      {isDetailBottomSheetOpen && (
        <motion.div
          key="task-detail-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.2 } }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          onClick={handleCloseBottomSheet}
          className="fixed inset-0 bg-background-black/70 z-40 md:hidden"
        />
      )}

      {/* 任務詳情 BottomSheet */}
      {isDetailBottomSheetOpen && selectedTask && (
        <motion.div
          key="task-bottom-sheet"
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
          {/* BottomSheet Header */}
          <FormProvider {...methods}>
            <div className="relative flex items-center justify-between p-2">
              {/* 關閉按鈕 */}
              <RoundBtn
                icon="xmark"
                onClick={handleCloseBottomSheet}
                size="md"
              />
              {/* 主要內容 input */}
              <input
                id="content"
                type="text"
                {...methods.register("content", {
                  onBlur: () => handleSubmit(onSubmit)(),
                })}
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

            {/* BottomSheet Content */}
            <div className="h-full flex flex-col items-center overflow-hidden">
              {folderContents.map((folder) => (
                <div
                  key={folder.id}
                  onClick={() => handleFolderClick(folder.id)}
                  className="w-full bg-background-white border-t-1 border-background-200"
                >
                  <div className="flex justify-center items-center gap-4 w-full p-4 text-lg text-textcolor">
                    <span>{folder.title}</span>
                    <motion.div
                      key="task-folder-icon"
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
                        className={"overflow-hidden bg-background-100"}
                      >
                        {folder.content}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* BottomSheet Footer */}
            <div className="fixed bottom-20 w-full h-12 flex flex-col justify-center text-right text-textcolor-light bg-background-white pr-8 border-t-1 border-background-200">
              <p>
                創建於{" "}
                {selectedTask.createdAt
                  ? format(new Date(selectedTask.createdAt), "yyyy-MM-dd HH:mm")
                  : "N/A"}
              </p>
            </div>
          </FormProvider>
        </motion.div>
      )}

      {/* 屬性選擇 Modal */}
      <PropsModal
        isSelectModalOpen={isSelectModalOpen}
        currentSelectingField={currentSelectingField}
        closeSelectModal={closeSelectModal}
        onUpdateTaskField={handleUpdateTaskField}
        taskData={selectedTask}
      />
    </AnimatePresence>
  );
}
