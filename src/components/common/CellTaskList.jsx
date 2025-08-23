import TaskItem, { mockTask } from "../ui/TaskItem";

// --- 為了預覽，創建一個包含多個假任務的陣列 ---
const mockTaskList = [
  // mockTask,
  // {
  //   ...mockTask,
  //   id: "2",
  //   content: "撰寫 PageLayout 的測試",
  //   isCompleted: true,
  //   priority: "medium",
  //   tags: ["測試"],
  // },
  // {
  //   ...mockTask,
  //   id: "3",
  //   content: "學習 D3.js 基礎",
  //   dueDate: null,
  //   priority: "low",
  //   tags: [],
  // },
];

export default function CellTaskList() {
  return (
    <div className="bg-white rounded-lg shadow-sm">
      {mockTaskList.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
