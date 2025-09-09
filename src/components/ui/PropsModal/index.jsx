import { useState, useEffect } from "react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { StaticDatePicker } from "@mui/x-date-pickers/StaticDatePicker";
import { StaticDateTimePicker } from "@mui/x-date-pickers/StaticDateTimePicker";
import { renderTimeViewClock } from "@mui/x-date-pickers/timeViewRenderers";

import cn from "../../../utils/cn";
import "../../../utils/fontawesome";

import RoundBtn from "../RoundBtn";

export default function PropsModal({
  isSelectModalOpen,
  currentSelectingField,
  closeSelectModal,
  onUpdateTaskField,
  taskData,
}) {
  const [selectedValue, setSelectedValue] = useState(null);
  const [currentView, setCurrentView] = useState("day");

  useEffect(() => {
    if (taskData && currentSelectingField) {
      if (currentSelectingField === "promodoro") {
        setSelectedValue({
          estimated: taskData.promodoro?.estimated || 0,
          completed: taskData.promodoro?.completed || 0,
          duration: taskData.promodoro?.duration || 25,
        });
      } else if (currentSelectingField === "remind") {
        setSelectedValue(taskData.remind || new Date().toISOString());
        setCurrentView("day");
      } else {
        setSelectedValue(taskData[currentSelectingField]);
      }
    } else {
      setSelectedValue(null);
    }
  }, [taskData, currentSelectingField, isSelectModalOpen]);

  const handleConfirm = () => {
    // 當確認按鈕點擊時，將選擇的值傳回父組件
    if (onUpdateTaskField && currentSelectingField !== null) {
      onUpdateTaskField(currentSelectingField, selectedValue);
    }
    closeSelectModal();
  };

  // 定義視圖順序
  const viewType = ["day", "hours", "minutes"];

  // 提醒 Modal 的 "下一步" 按鈕
  const handleNextView = () => {
    const currentIndex = viewType.indexOf(currentView);
    if (currentIndex < viewType.length - 1) {
      setCurrentView(viewType[currentIndex + 1]);
    }
  };

  // 清除提醒
  const handleClearRemind = () => {
    setSelectedValue(null);
    setCurrentView("day");
  };

  // 模擬的 project 數據
  const projects = [
    {
      pName: "任務",
      pIcon: "inbox",
      pColor: "text-gray-600",
      pBgColor: "bg-gray-200",
      id: "default",
    },
    {
      pName: "我的學習歷程",
      pIcon: "folder-open",
      pColor: "text-blue-500",
      pBgColor: "bg-blue-200",
      id: "personal",
    },
    {
      pName: "家庭事務",
      pIcon: "house",
      pColor: "text-teal-600",
      pBgColor: "bg-teal-100",
      id: "home",
    },
    {
      pName: "公司專案",
      pIcon: "house",
      pColor: "text-indigo-500",
      pBgColor: "bg-indigo-100",
      id: "work",
    },
  ];

  // 模擬的 tags 數據
  const allTags = [
    "重要",
    "緊急",
    "學習",
    "我獨自升級",
    "生活",
    "工作",
    "分工",
    "個人",
  ];

  return (
    <AnimatePresence>
      {isSelectModalOpen && (
        // Overlay
        <motion.div
          key="select-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.2 } }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          onClick={closeSelectModal}
          className="fixed inset-0 bg-background-black/70 z-50 flex items-center justify-center"
        >
          {/* Modal 本體 */}
          <motion.div
            key="select-field-modal"
            initial={{ y: -50, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              transition: { type: "spring", stiffness: 300, damping: 25 },
            }}
            exit={{ y: 50, opacity: 0, transition: { duration: 0.2 } }}
            onClick={(e) => e.stopPropagation()}
            className="bg-background-100 rounded-2xl shadow-xl max-w-sm w-full m-4 z-50 overflow-hidden flex flex-col"
          >
            <div className="flex justify-between items-center p-2 border-b-2 bg-background-white border-background-200">
              <h2 className="text-xl pl-4 pt-1 font-semibold text-textcolor">
                選擇
                {currentSelectingField === "project" && "主題"}
                {currentSelectingField === "tags" && "標籤"}
                {currentSelectingField === "priority" && "優先級"}
                {currentSelectingField === "promodoro" && "番茄鐘"}
                {currentSelectingField === "dueDate" && "截止日期"}
                {currentSelectingField === "remind" && "提醒"}
              </h2>
              <RoundBtn icon="xmark" size="md" onClick={closeSelectModal} />
            </div>
            <div className="flex-grow p-4 overflow-y-auto h-auto max-h-[500px]">
              {currentSelectingField === "project" && (
                <div>
                  <div className="flex flex-wrap gap-2">
                    {projects.map((project) => (
                      <button
                        key={project.id}
                        onClick={() => setSelectedValue(project)}
                        className={`px-3 py-1 rounded-full flex items-center gap-1
                          ${project.pBgColor} ${project.pColor}
                          ${
                            selectedValue?.id === project.id
                              ? "ring-3 ring-primary"
                              : "hover:opacity-70"
                          }
                        `}
                      >
                        <FontAwesomeIcon icon={project.pIcon} />
                        <span>{project.pName}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {currentSelectingField === "tags" && (
                <div>
                  <div className="flex flex-wrap gap-2">
                    {allTags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => {
                          const currentTags = selectedValue || [];
                          if (currentTags.includes(tag)) {
                            setSelectedValue(
                              currentTags.filter((t) => t !== tag)
                            );
                          } else {
                            setSelectedValue([...currentTags, tag]);
                          }
                        }}
                        className={`px-3 py-1 rounded-full border
                          ${
                            selectedValue?.includes(tag)
                              ? "bg-primary text-white border-primary"
                              : "bg-background-white text-textcolor border-textcolor-lighter hover:bg-background-100"
                          }
                        `}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {currentSelectingField === "priority" && (
                <div>
                  <div className="flex items-center justify-center gap-2">
                    {["none", "low", "medium", "high"].map((level) => (
                      <button
                        key={level}
                        onClick={() => setSelectedValue(level)}
                        className={`px-4 py-2 rounded-md flex items-center gap-2
                          ${
                            selectedValue === level
                              ? "bg-primary-light text-background-white shadow-md"
                              : "bg-background-100 text-textcolor hover:bg-background-200"
                          }
                        `}
                      >
                        <FontAwesomeIcon
                          icon="flag"
                          className={cn(
                            "text-lg",
                            level === "none"
                              ? "text-gray-400"
                              : level === "low"
                              ? "text-green-500"
                              : level === "medium"
                              ? "text-yellow-500"
                              : "text-red-500"
                          )}
                        />
                        {level === "none" && "無"}
                        {level === "low" && "低"}
                        {level === "medium" && "中"}
                        {level === "high" && "高"}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {currentSelectingField === "promodoro" && (
                <div className="flex justify-around gap-2">
                  <div className="flex flex-1 flex-col items-center gap-2 border-r-2 border-r-background-200">
                    <label htmlFor="estimated" className="text-textcolor">
                      預計番茄數：
                    </label>
                    <input
                      type="number"
                      id="estimated"
                      min="0"
                      value={selectedValue?.estimated || 0}
                      onChange={(e) =>
                        setSelectedValue({
                          ...selectedValue,
                          estimated: parseInt(e.target.value),
                        })
                      }
                      className="border rounded-md px-2 py-1 w-20 text-center border-primary bg-background-white focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div className="flex flex-1 flex-col items-center">
                    <label htmlFor="duration" className="text-gray-700">
                      番茄鐘時長 (分鐘)：
                    </label>
                    <input
                      type="number"
                      id="duration"
                      min="1"
                      value={selectedValue?.duration || 25}
                      onChange={(e) =>
                        setSelectedValue({
                          ...selectedValue,
                          duration: parseInt(e.target.value),
                        })
                      }
                      className="mt-auto border rounded-md px-2 py-1 w-20 text-center border-primary bg-background-white focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
              )}
              {currentSelectingField === "dueDate" && (
                <div className="flex flex-col gap-2">
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <StaticDatePicker
                      displayStaticWrapperAs="desktop"
                      label="選擇截止日期"
                      value={selectedValue ? new Date(selectedValue) : null}
                      onChange={(newValue) => {
                        setSelectedValue(
                          newValue ? newValue.toISOString() : null
                        );
                      }}
                      slots={{ actionBar: () => null }}
                    />
                  </LocalizationProvider>

                  <button
                    onClick={() => setSelectedValue(null)}
                    className="flex justify-center mt-2 px-3 py-2 bg-red-100 text-red-600 rounded-md text-sm hover:bg-red-200"
                  >
                    清除日期
                  </button>
                </div>
              )}
              {currentSelectingField === "remind" && (
                <div className="flex flex-col gap-2">
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <StaticDateTimePicker
                      displayStaticWrapperAs="desktop"
                      label="設定提醒時間"
                      value={selectedValue ? new Date(selectedValue) : null}
                      color="primary"
                      onChange={(newValue) => {
                        setSelectedValue(
                          newValue ? newValue.toISOString() : null
                        );
                      }}
                      view={currentView}
                      onViewChange={(newView) => setCurrentView(newView)}
                      slots={{ actionBar: () => null }}
                      viewRenderers={{
                        hours: renderTimeViewClock,
                        minutes: renderTimeViewClock,
                      }}
                    />
                  </LocalizationProvider>

                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={handleClearRemind}
                      className="flex-1 px-3 py-2 bg-red-100 text-red-600 rounded-md text-sm hover:bg-red-200 transition-colors duration-200 cursor-pointer shadow-md"
                    >
                      清除提醒
                    </button>
                    <button
                      onClick={handleNextView}
                      disabled={currentView === "minutes"}
                      className={cn(
                        "flex-1 px-3 py-2 rounded-md text-sm bg-cyan-200 text-cyan-600 hover:bg-cyan-200 transition-colors duration-200 cursor-pointer shadow-md",
                        currentView === "minutes" &&
                          "bg-background-200 text-textcolor-lighter hover:bg-background-200 cursor-not-allowed"
                      )}
                    >
                      下一步
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-center justify-center gap-2 p-3">
              <button
                onClick={handleConfirm}
                className="px-18 py-2 text-md rounded-2xl bg-primary text-background-white hover:bg-primary-dark transition-colors duration-200 cursor-pointer shadow-md"
              >
                確認
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
